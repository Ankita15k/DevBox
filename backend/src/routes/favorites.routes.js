import { Router } from "express";
import { isDbConnected } from "../config/db.js";
import { FavoriteModel } from "../models/Favorite.model.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const memoryFavorites = new Map();

function getUserSet(userId) {
  if (!memoryFavorites.has(userId)) {
    memoryFavorites.set(userId, new Set());
  }
  return memoryFavorites.get(userId);
}

export const favoritesRouter = Router();

favoritesRouter.use(requireAuth);

favoritesRouter.get("/", async (req, res) => {
  if (isDbConnected()) {
    const docs = await FavoriteModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ favorites: docs.map((d) => d.toolId) });
    return;
  }

  res.json({ favorites: [...getUserSet(req.user.id)] });
});

favoritesRouter.post("/", async (req, res) => {
  const { toolId } = req.body ?? {};
  if (typeof toolId !== "string" || !toolId.trim()) {
    res.status(400).json({ error: "toolId is required." });
    return;
  }

  const cleanToolId = toolId.trim();

  if (isDbConnected()) {
    await FavoriteModel.updateOne(
      { userId: req.user.id, toolId: cleanToolId },
      { $setOnInsert: { userId: req.user.id, toolId: cleanToolId } },
      { upsert: true }
    );
    res.status(201).json({ toolId: cleanToolId });
    return;
  }

  getUserSet(req.user.id).add(cleanToolId);
  res.status(201).json({ toolId: cleanToolId });
});

favoritesRouter.delete("/:toolId", async (req, res) => {
  const cleanToolId = req.params.toolId;

  if (isDbConnected()) {
    await FavoriteModel.deleteOne({ userId: req.user.id, toolId: cleanToolId });
    res.json({ removed: cleanToolId });
    return;
  }

  getUserSet(req.user.id).delete(cleanToolId);
  res.json({ removed: cleanToolId });
});
