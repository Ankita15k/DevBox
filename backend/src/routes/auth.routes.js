import { Router } from "express";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { isDbConnected } from "../config/db.js";
import { UserModel } from "../models/User.model.js";
import { requireAuth, signAuthToken } from "../middleware/auth.middleware.js";

export const memoryUsers = new Map();

export function sanitizeUser(user) {
  return {
    id: String(user._id ?? user.id),
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar || "",
    isActive: user.isActive ?? true,
    createdAt: user.createdAt || new Date().toISOString(),
  };
}

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    password.length < 6
  ) {
    res.status(400).json({
      error: "Name, valid email, and password (min 6 characters) are required.",
    });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);

  if (isDbConnected()) {
    const existing = await UserModel.findOne({ email: normalizedEmail });
    if (existing) {
      res.status(409).json({ error: "Email is already registered." });
      return;
    }
    const created = await UserModel.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    });
    const user = sanitizeUser(created);
    res.status(201).json({ token: signAuthToken(user), user });
    return;
  }

  if (memoryUsers.has(normalizedEmail)) {
    res.status(409).json({ error: "Email is already registered." });
    return;
  }

  const record = {
    id: `usr-${randomUUID().slice(0, 8)}`,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: "user",
    avatar: "",
    isActive: true,
    createdAt: new Date().toISOString(),
  };
  memoryUsers.set(normalizedEmail, record);
  const user = sanitizeUser(record);
  res.status(201).json({ token: signAuthToken(user), user });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "Email and password are required." });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const record = isDbConnected()
    ? await UserModel.findOne({ email: normalizedEmail })
    : memoryUsers.get(normalizedEmail);

  if (!record || record.isActive === false) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const valid = await bcrypt.compare(password, record.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const user = sanitizeUser(record);
  res.json({ token: signAuthToken(user), user });
});

authRouter.post("/logout", (_req, res) => {
  res.json({ message: "Logged out successfully." });
});

authRouter.post("/refresh", requireAuth, (req, res) => {
  const token = signAuthToken(req.user);
  res.json({ token });
});

authRouter.post("/forgot-password", (req, res) => {
  const { email } = req.body ?? {};
  if (typeof email !== "string" || !email.trim()) {
    res.status(400).json({ error: "Email is required." });
    return;
  }
  res.json({
    message: "If an account exists for that email, reset instructions have been prepared.",
  });
});

authRouter.post("/reset-password", async (req, res) => {
  const { email, newPassword } = req.body ?? {};
  if (typeof email !== "string" || typeof newPassword !== "string" || newPassword.length < 6) {
    res.status(400).json({ error: "Valid email and newPassword (min 6 chars) are required." });
    return;
  }
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(newPassword, 10);

  if (isDbConnected()) {
    const updated = await UserModel.findOneAndUpdate(
      { email: normalizedEmail },
      { passwordHash },
      { new: true }
    );
    if (!updated) {
      res.status(404).json({ error: "User not found." });
      return;
    }
    res.json({ message: "Password updated successfully." });
    return;
  }

  const record = memoryUsers.get(normalizedEmail);
  if (!record) {
    res.status(404).json({ error: "User not found." });
    return;
  }
  record.passwordHash = passwordHash;
  res.json({ message: "Password updated successfully." });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  if (isDbConnected()) {
    const user = await UserModel.findById(req.user.id).select("-passwordHash");
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user: sanitizeUser(user) });
    return;
  }

  const found = [...memoryUsers.values()].find((u) => u.id === req.user.id);
  if (!found) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json({ user: sanitizeUser(found) });
});

authRouter.patch("/profile", requireAuth, async (req, res) => {
  const { name, avatar } = req.body ?? {};
  const updates = {};
  if (typeof name === "string" && name.trim()) updates.name = name.trim();
  if (typeof avatar === "string") updates.avatar = avatar.trim();

  if (isDbConnected()) {
    const updated = await UserModel.findByIdAndUpdate(req.user.id, updates, {
      new: true,
    }).select("-passwordHash");
    if (!updated) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ user: sanitizeUser(updated) });
    return;
  }

  const found = [...memoryUsers.values()].find((u) => u.id === req.user.id);
  if (!found) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  Object.assign(found, updates);
  res.json({ user: sanitizeUser(found) });
});
