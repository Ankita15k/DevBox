import { Router } from "express";
import { INITIAL_TOOLS } from "../data/tools.seed.js";

export const toolsRouter = Router();

toolsRouter.get("/", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
  const category =
    typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "";

  const filtered = INITIAL_TOOLS.filter((tool) => {
    const matchesCategory = !category || tool.category.toLowerCase() === category;
    const matchesQuery =
      !q ||
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  res.json({
    count: filtered.length,
    tools: filtered,
  });
});

toolsRouter.get("/:toolId", (req, res) => {
  const tool = INITIAL_TOOLS.find((t) => t.toolId === req.params.toolId);
  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }
  res.json({ tool });
});
