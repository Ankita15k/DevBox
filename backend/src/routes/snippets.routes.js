import { Router } from "express";
import { randomUUID } from "node:crypto";
import { isDbConnected } from "../config/db.js";
import { SnippetModel } from "../models/Snippet.model.js";

export const snippetsStore = [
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

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

snippetsRouter.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
    const language =
      typeof req.query.language === "string" ? req.query.language.trim().toLowerCase() : "";

    if (isDbConnected()) {
      const filter = {};
      if (language) filter.language = new RegExp(`^${escapeRegex(language)}$`, "i");
      if (q) {
        const safeQ = escapeRegex(q);
        filter.$or = [
          { title: new RegExp(safeQ, "i") },
          { description: new RegExp(safeQ, "i") },
          { tags: new RegExp(safeQ, "i") },
        ];
      }
      const docs = await SnippetModel.find(filter).sort({ createdAt: -1 });
      res.json({ count: docs.length, snippets: docs });
      return;
    }

    const filtered = snippetsStore.filter((s) => {
      const matchesLang = !language || s.language.toLowerCase() === language;
      const matchesQ =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));
      return matchesLang && matchesQ;
    });

    res.json({ count: filtered.length, snippets: filtered });
  } catch (err) {
    next(err);
  }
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

snippetsRouter.put("/:id", async (req, res) => {
  const { title, description, language, code, tags } = req.body ?? {};
  const updates = {};
  if (typeof title === "string" && title.trim()) updates.title = title.trim();
  if (typeof description === "string") updates.description = description.trim();
  if (typeof language === "string" && language.trim()) updates.language = language.trim();
  if (typeof code === "string" && code.trim()) updates.code = code;
  if (Array.isArray(tags)) updates.tags = tags.filter((t) => typeof t === "string");

  if (isDbConnected()) {
    const updated = await SnippetModel.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).catch(() => null);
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
  Object.assign(found, updates);
  res.json({ snippet: found });
});

snippetsRouter.delete("/:id", async (req, res) => {
  if (isDbConnected()) {
    const deleted = await SnippetModel.findByIdAndDelete(req.params.id).catch(() => null);
    if (!deleted) {
      res.status(404).json({ error: "Snippet not found" });
      return;
    }
    res.json({ deleted: req.params.id });
    return;
  }

  const idx = snippetsStore.findIndex((s) => s.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Snippet not found" });
    return;
  }
  snippetsStore.splice(idx, 1);
  res.json({ deleted: req.params.id });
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

snippetsRouter.delete("/:id/share", async (req, res) => {
  if (isDbConnected()) {
    const updated = await SnippetModel.findByIdAndUpdate(
      req.params.id,
      { isPublic: false, $unset: { shareToken: 1 } },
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
  found.isPublic = false;
  delete found.shareToken;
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
