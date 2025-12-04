import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function createServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/ping", (req, res) => {
    res.json({ message: "API is working" });
  });

  return app;
}

export { createServer };
