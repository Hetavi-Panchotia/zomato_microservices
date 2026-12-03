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
    service: "Order Service",
    status: "running",
  });
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      service: "Order Service",
      database: "connected",
    });
  } catch (error) {
    res.status(503).json({
      service: "Order Service",
      database: "unavailable",
    });
  }
});

const PORT = process.env.PORT || 4003;

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});