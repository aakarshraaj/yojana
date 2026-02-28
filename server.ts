import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type WaitlistRecord = {
  id: number;
  name: string;
  mobile: string;
  age?: string;
  state?: string;
  interest?: string;
  created_at: string;
};

interface WaitlistStore {
  insert(data: {
    name: string;
    mobile: string;
    age?: string;
    state?: string;
    interest?: string;
  }): Promise<{ duplicate: boolean }>;
  count(): Promise<number>;
}

class JsonWaitlistStore implements WaitlistStore {
  private filePath: string;
  private rows: WaitlistRecord[];

  constructor(filePath: string) {
    this.filePath = filePath;
    if (fs.existsSync(filePath)) {
      try {
        this.rows = JSON.parse(fs.readFileSync(filePath, "utf8")) as WaitlistRecord[];
      } catch {
        this.rows = [];
      }
    } else {
      this.rows = [];
    }
  }

  async insert(data: { name: string; mobile: string; age?: string; state?: string; interest?: string }) {
    const { name, mobile, age, state, interest } = data;
    const existing = this.rows.find((row) => row.mobile === mobile);
    if (existing) return { duplicate: true };

    const nextId = (this.rows[this.rows.length - 1]?.id ?? 0) + 1;
    const row: WaitlistRecord = {
      id: nextId,
      name,
      mobile,
      age,
      state,
      interest,
      created_at: new Date().toISOString(),
    };
    this.rows.push(row);
    fs.writeFileSync(this.filePath, JSON.stringify(this.rows, null, 2));
    return { duplicate: false };
  }

  async count() {
    return this.rows.length;
  }
}

class SupabaseWaitlistStore implements WaitlistStore {
  private readonly baseUrl: string;
  private readonly serviceKey: string;
  private readonly table: string;

  constructor(baseUrl: string, serviceKey: string, table: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.serviceKey = serviceKey;
    this.table = table;
  }

  async insert(data: { name: string; mobile: string; age?: string; state?: string; interest?: string }) {
    const attemptInsert = async (payload: Record<string, unknown>) =>
      fetch(`${this.baseUrl}/rest/v1/${this.table}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: this.serviceKey,
          Authorization: `Bearer ${this.serviceKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      });

    let res = await attemptInsert({
      name: data.name,
      mobile: data.mobile,
      age: data.age || null,
      state: data.state || null,
      interest: data.interest || null,
    });

    // If user table doesn't yet have optional columns, retry with only required fields.
    if (!res.ok && res.status >= 400 && res.status < 500) {
      const body = await res.text();
      const lower = body.toLowerCase();
      const isMissingColumn =
        lower.includes("column") &&
        (lower.includes("age") || lower.includes("state") || lower.includes("interest"));
      const isDuplicate =
        res.status === 409 || lower.includes("duplicate key") || lower.includes("23505");

      if (isDuplicate) return { duplicate: true };

      if (isMissingColumn) {
        res = await attemptInsert({
          name: data.name,
          mobile: data.mobile,
        });
      } else {
        throw new Error(`Supabase insert failed (${res.status}): ${body}`);
      }
    }

    if (res.ok) return { duplicate: false };

    const errorBody = await res.text();
    if (
      res.status === 409 ||
      errorBody.includes("duplicate key") ||
      errorBody.includes("23505")
    ) {
      return { duplicate: true };
    }

    throw new Error(`Supabase insert failed (${res.status}): ${errorBody}`);
  }

  async count() {
    const res = await fetch(`${this.baseUrl}/rest/v1/${this.table}?select=id`, {
      method: "HEAD",
      headers: {
        apikey: this.serviceKey,
        Authorization: `Bearer ${this.serviceKey}`,
        Prefer: "count=exact",
      },
    });

    if (!res.ok) {
      throw new Error(`Supabase count failed (${res.status})`);
    }

    const contentRange = res.headers.get("content-range");
    const total = contentRange?.split("/")?.[1];
    return Number(total || 0);
  }
}

async function createStore(): Promise<WaitlistStore> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseTable = process.env.SUPABASE_WAITLIST_TABLE || "waitlist";

  if (supabaseUrl && supabaseServiceRoleKey) {
    console.log(`Using Supabase waitlist storage (${supabaseTable})`);
    return new SupabaseWaitlistStore(supabaseUrl, supabaseServiceRoleKey, supabaseTable);
  }

  try {
    const betterSqlite = await import("better-sqlite3");
    const Database = betterSqlite.default as any;
    const db = new Database(path.join(__dirname, "waitlist.db"));

    db.exec(`
      CREATE TABLE IF NOT EXISTS waitlist (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        mobile TEXT UNIQUE,
        age TEXT,
        state TEXT,
        interest TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const store: WaitlistStore = {
      async insert(data: { name: string; mobile: string; age?: string; state?: string; interest?: string }) {
        try {
          const stmt = db.prepare(
            "INSERT INTO waitlist (name, mobile, age, state, interest) VALUES (?, ?, ?, ?, ?)"
          );
          stmt.run(
            data.name,
            data.mobile,
            data.age || null,
            data.state || null,
            data.interest || null
          );
          return { duplicate: false };
        } catch (err: any) {
          if (err?.code === "SQLITE_CONSTRAINT") return { duplicate: true };
          throw err;
        }
      },
      async count() {
        const row = db.prepare("SELECT COUNT(*) as count FROM waitlist").get() as {
          count: number;
        };
        return row.count;
      },
    };
    console.log("Using SQLite waitlist storage");
    return store;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`SQLite unavailable, using JSON waitlist storage. (${message})`);
    return new JsonWaitlistStore(path.join(__dirname, "waitlist.json"));
  }
}

async function startServer() {
  const app = express();
  const requestedPort = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "0.0.0.0";
  const portRetries = Number(process.env.PORT_RETRIES || 15);
  const store = await createStore();

  app.use(express.json());

  // API Routes
  app.post("/api/waitlist", async (req, res) => {
    const { name, mobile, age, state, interest } = req.body as {
      name?: string;
      mobile?: string;
      age?: string;
      state?: string;
      interest?: string;
    };
    
    if (!mobile) {
      return res.status(400).json({ error: "Mobile number is required" });
    }

    try {
      const result = await store.insert({
        name: name || "Anonymous",
        mobile,
        age,
        state,
        interest: interest || "General",
      });
      if (result.duplicate) {
        return res.status(400).json({ error: "This mobile number is already on the waitlist." });
      }
      res.json({ success: true, message: "Joined waitlist successfully!" });
    } catch {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/waitlist/count", async (req, res) => {
    try {
      res.json({ count: await store.count() });
    } catch {
      res.status(500).json({ count: 0 });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const hmrPort = Number(process.env.HMR_PORT || 24679);
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {
          port: hmrPort,
        },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const startListening = (port: number, retriesLeft: number) => {
    const server = app.listen(port, host, () => {
      console.log(`Server running on http://localhost:${port}`);
      if (port !== requestedPort) {
        console.log(`Port ${requestedPort} was busy, switched to ${port}.`);
      }
    });

    server.on("error", (err: NodeJS.ErrnoException) => {
      if (err.code === "EADDRINUSE" && retriesLeft > 0) {
        const nextPort = port + 1;
        console.warn(`Port ${port} is in use. Trying ${nextPort}...`);
        startListening(nextPort, retriesLeft - 1);
        return;
      }
      console.error(`Failed to start server on ${host}:${port}:`, err.message);
      process.exit(1);
    });
  };

  startListening(requestedPort, portRetries);
}

startServer();
