import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";

// Import route handlers - will add back one by one

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Simple test routes
  app.get("/api/ping", (req, res) => {
    res.json({ 
      message: "FlowForge AI API is running",
      timestamp: new Date().toISOString(),
      version: "1.0.0"
    });
  });

  app.get("/api/test", (req, res) => {
    res.json({
      message: "Test endpoint working",
      timestamp: new Date().toISOString()
    });
  });

  // Demo route (legacy) - inline to avoid import issues
  app.get("/api/demo", (req, res) => {
    res.json({
      message: "Hello from Express server",
      timestamp: new Date().toISOString()
    });
  });

  // Temporarily removed all route handlers to isolate the issue

  // Serve static files in production
  if (process.env.NODE_ENV === "production") {
    const spaPath = join(__dirname, "../spa");
    app.use(express.static(spaPath));
    
    // SPA fallback - serve index.html for all non-API routes
    app.get("*", (req, res) => {
      res.sendFile(join(spaPath, "index.html"));
    });
  }

  return app;
}

// Create and start server (for testing)
if (import.meta.url === `file://${process.argv[1]}`) {
  const app = createServer();
  const port = process.env.PORT || 8080;

  app.listen(port, () => {
    console.log(`🚀 FlowForge AI server running at http://localhost:${port}`);
  });
}

export { createServer };
