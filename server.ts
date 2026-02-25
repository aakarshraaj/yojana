import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("waitlist.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS waitlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    mobile TEXT UNIQUE,
    interest TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/waitlist", (req, res) => {
    const { name, mobile, interest } = req.body;
    
    if (!mobile) {
      return res.status(400).json({ error: "Mobile number is required" });
    }

    try {
      const stmt = db.prepare("INSERT INTO waitlist (name, mobile, interest) VALUES (?, ?, ?)");
      stmt.run(name || "Anonymous", mobile, interest || "General");
      res.json({ success: true, message: "Joined waitlist successfully!" });
    } catch (err: any) {
      if (err.code === "SQLITE_CONSTRAINT") {
        return res.status(400).json({ error: "This mobile number is already on the waitlist." });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/waitlist/count", (req, res) => {
    const row = db.prepare("SELECT COUNT(*) as count FROM waitlist").get() as { count: number };
    res.json({ count: row.count + 12450 }); // Add a base offset for social proof
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
