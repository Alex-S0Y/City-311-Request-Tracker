import express from "express";
import crypto from "crypto";
import { readFile, writeFile } from "fs/promises";

const router = express.Router();
const DATA_FILE = new URL("../data/requests.json", import.meta.url);
const VALID_STATUSES = ["Open", "In Progress", "Resolved"];

async function readRequests() {
  const text = await readFile(DATA_FILE, "utf-8");
  return JSON.parse(text);
}

async function writeRequests(requests) {
  await writeFile(DATA_FILE, JSON.stringify(requests, null, 2));
}

// api requests
router.get("/", async (req, res, next) => {
  try {
    const requests = await readRequests();
    const { status } = req.query;

    if (status) {
      const filtered = requests.filter((r) => r.status === status);
      return res.json(filtered);
    }

    res.json(requests);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const requests = await readRequests();
    const requestedItem = requests.find((r) => r.id === id);
    if (!requestedItem) {
      return res.status(404).json({ error: "Request not found" });
    }
    res.json(requestedItem);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, category, address, description } = req.body;

    if (!title || !category || !address || !description) {
      return res.status(400).json({
        error: "title, category, address and description are required",
      });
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
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const requests = await readRequests();
    const requestedItem = requests.find((r) => r.id === id);

    if (!requestedItem) {
      return res.status(404).json({ error: "Request not found" });
    }

    requestedItem.status = status;
    await writeRequests(requests);
    res.json(requestedItem);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const requests = await readRequests();
    const index = requests.findIndex((r) => r.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Request not found" });
    }

    requests.splice(index, 1);
    await writeRequests(requests);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
