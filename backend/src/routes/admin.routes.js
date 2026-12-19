import { Router } from "express";
import { isDbConnected } from "../config/db.js";
import { UserModel } from "../models/User.model.js";
import { SnippetModel } from "../models/Snippet.model.js";
import { requireAuth, requireRole } from "../middleware/auth.middleware.js";
import { memoryUsers, sanitizeUser } from "./auth.routes.js";
import { snippetsStore } from "./snippets.routes.js";
import { toolsStore } from "./tools.routes.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));

adminRouter.get("/users", async (_req, res) => {
  if (isDbConnected()) {
    const users = await UserModel.find().select("-passwordHash").sort({ createdAt: -1 });
    res.json({ count: users.length, users: users.map(sanitizeUser) });
    return;
  }
  const users = [...memoryUsers.values()].map(sanitizeUser);
  res.json({ count: users.length, users });
});

adminRouter.patch("/users/:id/role", async (req, res) => {
  const { role } = req.body ?? {};
  if (!["user", "contributor", "moderator", "admin"].includes(role)) {
    res.status(400).json({ error: "Invalid role." });
    return;
  }

  if (isDbConnected()) {
    const updated = await UserModel.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-passwordHash");
    if (!updated) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user: sanitizeUser(updated) });
    return;
  }

  const found = [...memoryUsers.values()].find((u) => u.id === req.params.id);
  if (!found) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  found.role = role;
  res.json({ user: sanitizeUser(found) });
});

adminRouter.patch("/users/:id/status", async (req, res) => {
  const { isActive } = req.body ?? {};
  if (typeof isActive !== "boolean") {
    res.status(400).json({ error: "isActive boolean is required." });
    return;
  }

  if (isDbConnected()) {
    const updated = await UserModel.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    ).select("-passwordHash");
    if (!updated) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user: sanitizeUser(updated) });
    return;
  }

  const found = [...memoryUsers.values()].find((u) => u.id === req.params.id);
  if (!found) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  found.isActive = isActive;
  res.json({ user: sanitizeUser(found) });
});

adminRouter.get("/analytics", async (_req, res) => {
  const totalUsers = isDbConnected()
    ? await UserModel.countDocuments()
    : memoryUsers.size;
  const totalSnippets = isDbConnected()
    ? await SnippetModel.countDocuments()
    : snippetsStore.length;

  res.json({
    analytics: {
      totalUsers,
      totalSnippets,
      totalTools: toolsStore.length,
      activeTools: toolsStore.filter((t) => t.status === "active").length,
      storageMode: isDbConnected() ? "mongodb" : "in-memory",
    },
  });
});
