import { Router } from "express";
import { randomUUID } from "node:crypto";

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
    createdAt: new Date().toISOString(),
  },
];

export const snippetsRouter = Router();

snippetsRouter.get("/", (_req, res) => {
  res.json({
    count: snippetsStore.length,
    snippets: snippetsStore,
  });
});

snippetsRouter.post("/", (req, res) => {
  const { title, description = "", language = "plaintext", code, tags = [], isPublic = false } =
    req.body ?? {};

  if (typeof title !== "string" || !title.trim() || typeof code !== "string" || !code.trim()) {
    res.status(400).json({ error: "Both title and code are required." });
    return;
  }

  const created = {
    id: `snp-${randomUUID().slice(0, 8)}`,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    language: typeof language === "string" ? language.trim() : "plaintext",
    code,
    tags: Array.isArray(tags) ? tags.filter((t) => typeof t === "string") : [],
    isPublic: Boolean(isPublic),
    createdAt: new Date().toISOString(),
  };

  snippetsStore.unshift(created);
  res.status(201).json({ snippet: created });
});
