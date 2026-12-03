require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/", (req, res) => {
  res.json({
    service: "Product Service",
    status: "running",
  });
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      service: "Product Service",
      database: "connected",
    });
  } catch (error) {
    res.status(503).json({
      service: "Product Service",
      database: "unavailable",
    });
  }
});

const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});