import express from "express";
import cors from "cors";
import requestsRouter from "./routes/requests.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/requests", requestsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// api requests
app.get("/api/requests", async (req, res) => {});

app.get("/api/requests/:id", async (req, res) => {});

app.post("/api/requests", async (req, res) => {});

app.patch("/api/requests/:id", async (req, res) => {});

app.delete("/api/requests/:id", async (req, res) => {});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
