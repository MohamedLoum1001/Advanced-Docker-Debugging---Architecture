import express from "express";
import pkg from "pg";
import fs from "fs";

const { Pool } = pkg;
const app = express();

const password = fs
  .readFileSync(process.env.POSTGRES_PASSWORD_FILE, "utf8")
  .trim();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.POSTGRES_USER,
  password,
  database: process.env.POSTGRES_DB,
  port: process.env.DB_PORT,
});

app.get("/api/health", async (req, res) => {
  const r = await pool.query("SELECT 1");
  res.json({ status: "ok", db: r.rowCount });
});

app.listen(3000, () => {
  console.log("✅ Backend running on port 3000");
});
