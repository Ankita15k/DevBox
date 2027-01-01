import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.routes.js";
import { toolsRouter } from "./routes/tools.routes.js";
import { sharedRouter, snippetsRouter } from "./routes/snippets.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { favoritesRouter } from "./routes/favorites.routes.js";
import { adminRouter } from "./routes/admin.routes.js";

export function createApp() {
  const app = express();
  const rawOrigins = process.env.CORS_ORIGIN || "http://localhost:5173";
  const allowedOrigins = rawOrigins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
    })
  );
  app.use(express.json({ limit: "1mb" }));

  app.use("/api/v1/health", healthRouter);
  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/tools", toolsRouter);
  app.use("/api/v1/snippets", snippetsRouter);
  app.use("/api/v1/shared", sharedRouter);
  app.use("/api/v1/favorites", favoritesRouter);
  app.use("/api/v1/admin", adminRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  app.use((err, _req, res, _next) => {
    console.error("Unhandled API error:", err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
