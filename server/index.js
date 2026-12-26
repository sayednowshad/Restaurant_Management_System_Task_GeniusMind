import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// UI prototype only: sample data is served from memory.
// No MongoDB or other database is configured.
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Prototype API is running" });
});

app.get("/api/summary", (_req, res) => {
  res.json({
    revenue: 85240,
    orders: 128,
    customers: 864,
    retention: 38.6
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Express API running at http://localhost:${PORT}`));