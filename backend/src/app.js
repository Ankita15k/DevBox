import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.routes.js";
import { toolsRouter } from "./routes/tools.routes.js";
import { snippetsRouter } from "./routes/snippets.routes.js";

export function createApp() {
  const app = express();
  const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

  app.use(cors({ origin: corsOrigin }));
  app.use(express.json({ limit: "1mb" }));

  app.use("/api/v1/health", healthRouter);
  app.use("/api/v1/tools", toolsRouter);
  app.use("/api/v1/snippets", snippetsRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  return app;
}
