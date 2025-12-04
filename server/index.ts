import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";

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

  // API Routes - defined inline to avoid import issues
  
  // Health check
  app.get("/api/ping", (req, res) => {
    res.json({ 
      message: "FlowForge AI API is running",
      timestamp: new Date().toISOString(),
      version: "1.0.0"
    });
  });

  // Demo route (legacy)
  app.get("/api/demo", (req, res) => {
    res.json({
      message: "Hello from Express server",
      timestamp: new Date().toISOString()
    });
  });

  // Authentication routes - simplified for now
  app.post("/api/auth/signin", (req, res) => {
    // Simplified auth for demo
    res.json({
      success: true,
      data: {
        user: { email: "demo@flowforge.ai", uid: "demo-user" },
        token: "demo-token"
      },
      timestamp: new Date().toISOString()
    });
  });

  app.post("/api/auth/signup", (req, res) => {
    // Simplified signup for demo
    res.json({
      success: true,
      data: {
        user: { email: req.body.email, uid: "new-user" },
        token: "demo-token"
      },
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/auth/validate", (req, res) => {
    res.json({
      email: "demo@flowforge.ai",
      uid: "demo-user",
      plan: "free",
      primaryPlatform: "n8n",
      onboardingCompleted: true
    });
  });

  // Workflow routes - simplified
  app.post("/api/workflows/generate", (req, res) => {
    // Mock workflow generation
    setTimeout(() => {
      res.json({
        success: true,
        workflow: {
          id: `workflow_${Date.now()}`,
          title: "Generated Workflow",
          description: req.body.input,
          platform: req.body.platform,
          code: JSON.stringify({ nodes: [], connections: {} }, null, 2),
          metadata: {
            nodesCount: 2,
            complexity: "simple",
            estimatedExecutionTime: 30,
            tags: ["demo"],
            version: "1.0"
          },
          createdAt: new Date().toISOString()
        }
      });
    }, 1500);
  });

  app.get("/api/usage", (req, res) => {
    res.json({
      success: true,
      data: {
        userId: "demo-user",
        currentPeriod: {
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
        limits: {
          n8n: 3,
          zapier: 10,
          make: 10,
          power_automate: 10,
        },
        usage: {
          n8n: 1,
          zapier: 3,
          make: 2,
          power_automate: 0,
        },
        resetDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      }
    });
  });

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

// Only start standalone server in production
if (process.env.NODE_ENV === "production") {
  const app = createServer();
  const port = process.env.PORT || 8080;

  app.listen(port, () => {
    console.log(`🚀 FlowForge AI server running at http://localhost:${port}`);
    console.log(`📊 API endpoints available at http://localhost:${port}/api/`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

export { createServer };
