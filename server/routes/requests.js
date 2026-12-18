import express from "express";
import { readFile, writeFile } from "fs/promises";

const router = express.Router();
const DATA_FILE = new URL("../data/requests.json", import.meta.url);

async function readRequests() {
  const text = await readFile(DATA_FILE, "utf-8");
  return JSON.parse(text);
}

async function writeRequests(requests) {
  await writeFile(DATA_FILE, JSON.stringify(requests, null, 2));
}

// api requests
router.get("/", async (req, res) => {
  const requests = await readRequests();
  const { status } = req.query;

  if (status) {
    const filtered = requests.filter((r) => r.status === status);
    return res.json(filtered);
  }

  res.json(requests);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const requests = await readRequests();
  const requestedItem = requests.find((r) => r.id === id);
  if (!requestedItem) {
    return res.status(404).json({ error: "Request not found" });
  }
  res.json(requestedItem);
});

router.post("/", async (req, res) => {
  const { title, category, address, description } = req.body;

  if (!title || !category || !address || !description) {
    return res
      .status(400)
      .json({ error: "title, category, address and description are required" });
  }

  const newRequest = {
    id: crypto.randomUUID(),
    title,
    category,
    address,
    description,
    status: "Open",
    createdAt: new Date().toISOString(),
  };

  const requests = await readRequests();
  requests.push(newRequest);
  await writeRequests(requests);
  res.status(201).json(newRequest);
});

router.patch("/:id", async (req, res) => {});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const requests = await readRequests();
  const request = requests.find((r) => r.id === id);
  if (!request) {
    return res.status(404).json({ error: "Request not found" });
  }

  res.json(request);
});

export default router;
