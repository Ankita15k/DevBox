import { Router } from "express";
import { INITIAL_TOOLS } from "../data/tools.seed.js";
import { requireAuth, requireRole } from "../middleware/auth.middleware.js";

export const toolsStore = [...INITIAL_TOOLS];

export const toolsRouter = Router();

toolsRouter.get("/", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
  const category =
    typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "";

  const filtered = toolsStore.filter((tool) => {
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
  const tool = toolsStore.find((t) => t.toolId === req.params.toolId);
  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }
  res.json({ tool });
});

toolsRouter.post("/", requireAuth, (req, res) => {
  const { toolId, name, description, category, tags = [], route, icon = "wrench" } =
    req.body ?? {};

  if (!toolId || !name || !description || !category) {
    res.status(400).json({
      error: "toolId, name, description, and category are required.",
    });
    return;
  }

  if (toolsStore.some((t) => t.toolId === toolId)) {
    res.status(409).json({ error: "A tool with this toolId already exists." });
    return;
  }

  const created = {
    toolId: String(toolId).trim(),
    name: String(name).trim(),
    description: String(description).trim(),
    category: String(category).trim(),
    tags: Array.isArray(tags) ? tags.filter((t) => typeof t === "string") : [],
    route: route ? String(route).trim() : `/tools/${String(toolId).trim()}`,
    icon: String(icon),
    status: "active",
  };

  toolsStore.push(created);
  res.status(201).json({ tool: created });
});

toolsRouter.put("/:toolId", requireAuth, (req, res) => {
  const tool = toolsStore.find((t) => t.toolId === req.params.toolId);
  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }

  const { name, description, category, tags, status } = req.body ?? {};
  if (typeof name === "string" && name.trim()) tool.name = name.trim();
  if (typeof description === "string" && description.trim()) tool.description = description.trim();
  if (typeof category === "string" && category.trim()) tool.category = category.trim();
  if (Array.isArray(tags)) tool.tags = tags.filter((t) => typeof t === "string");
  if (["active", "draft", "deprecated"].includes(status)) tool.status = status;

  res.json({ tool });
});

toolsRouter.delete("/:toolId", requireAuth, requireRole("admin", "moderator"), (req, res) => {
  const idx = toolsStore.findIndex((t) => t.toolId === req.params.toolId);
  if (idx === -1) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }
  toolsStore[idx].status = "deprecated";
  res.json({ tool: toolsStore[idx] });
});
