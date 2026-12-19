import { Router } from "express";
import { randomUUID } from "node:crypto";
import { isDbConnected } from "../config/db.js";
import { SnippetModel } from "../models/Snippet.model.js";

const snippetsStore = [
  {
    id: "snp-1",
    title: "Debounce Helper (JavaScript)",
    description: "Lightweight helper to debounce rapid function calls.",
    language: "javascript",
    code: `export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`,
    tags: ["javascript", "react", "utility"],
    isPublic: true,
    shareToken: "demo-debounce",
    createdAt: new Date().toISOString(),
  },
  {
    id: "snp-2",
    title: "Safe JSON Parse Helper",
    description: "Parse JSON with a fallback value instead of throwing.",
    language: "javascript",
    code: `export function safeJsonParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}`,
    tags: ["json", "javascript", "helpers"],
    isPublic: true,
    shareToken: "demo-json-parse",
    createdAt: new Date().toISOString(),
  },
];

export const snippetsRouter = Router();
export const sharedRouter = Router();

snippetsRouter.get("/", async (_req, res) => {
  if (isDbConnected()) {
    const docs = await SnippetModel.find().sort({ createdAt: -1 });
    res.json({ count: docs.length, snippets: docs });
    return;
  }

  res.json({ count: snippetsStore.length, snippets: snippetsStore });
});

snippetsRouter.post("/", async (req, res) => {
  const {
    title,
    description = "",
    language = "plaintext",
    code,
    tags = [],
    isPublic = false,
  } = req.body ?? {};

  if (typeof title !== "string" || !title.trim() || typeof code !== "string" || !code.trim()) {
    res.status(400).json({ error: "Both title and code are required." });
    return;
  }

  const cleanTags = Array.isArray(tags) ? tags.filter((t) => typeof t === "string") : [];

  if (isDbConnected()) {
    const created = await SnippetModel.create({
      title: title.trim(),
      description: typeof description === "string" ? description.trim() : "",
      language: typeof language === "string" ? language.trim() : "plaintext",
      code,
      tags: cleanTags,
      isPublic: Boolean(isPublic),
      shareToken: isPublic ? randomUUID().slice(0, 12) : undefined,
    });
    res.status(201).json({ snippet: created });
    return;
  }

  const created = {
    id: `snp-${randomUUID().slice(0, 8)}`,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    language: typeof language === "string" ? language.trim() : "plaintext",
    code,
    tags: cleanTags,
    isPublic: Boolean(isPublic),
    shareToken: isPublic ? randomUUID().slice(0, 12) : undefined,
    createdAt: new Date().toISOString(),
  };

  snippetsStore.unshift(created);
  res.status(201).json({ snippet: created });
});

snippetsRouter.get("/:id", async (req, res) => {
  const snippet = isDbConnected()
    ? await SnippetModel.findById(req.params.id).catch(() => null)
    : snippetsStore.find((s) => s.id === req.params.id);

  if (!snippet) {
    res.status(404).json({ error: "Snippet not found" });
    return;
  }
  res.json({ snippet });
});

snippetsRouter.post("/:id/share", async (req, res) => {
  const token = randomUUID().slice(0, 12);

  if (isDbConnected()) {
    const updated = await SnippetModel.findByIdAndUpdate(
      req.params.id,
      { isPublic: true, shareToken: token },
      { new: true }
    ).catch(() => null);
    if (!updated) {
      res.status(404).json({ error: "Snippet not found" });
      return;
    }
    res.json({ snippet: updated });
    return;
  }

  const found = snippetsStore.find((s) => s.id === req.params.id);
  if (!found) {
    res.status(404).json({ error: "Snippet not found" });
    return;
  }
  found.isPublic = true;
  found.shareToken = token;
  res.json({ snippet: found });
});

sharedRouter.get("/:token", async (req, res) => {
  const snippet = isDbConnected()
    ? await SnippetModel.findOne({ shareToken: req.params.token, isPublic: true })
    : snippetsStore.find((s) => s.shareToken === req.params.token && s.isPublic);

  if (!snippet) {
    res.status(404).json({ error: "Shared snippet not found" });
    return;
  }
  res.json({ snippet });
});
