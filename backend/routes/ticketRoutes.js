import { Router } from "express";
import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";
import { validateTicket } from "../middleware/validateTicket.js";

const router = Router();
const notFound = (res) => res.status(404).json({ error: "Ticket not found" });

router.param("id", (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : notFound(res)
);

router.get("/", async (req, res) => {
  res.json(await Ticket.find());
});

router.get("/:id", async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return notFound(res);
  res.json(ticket);
});

router.post("/", validateTicket, async (req, res) => {
  const { title, description, priority, category, status } = req.body;
  const ticket = await Ticket.create({ title, description, priority, category, status });
  res.status(201).json(ticket);
});

router.put("/:id", validateTicket, async (req, res) => {
  const fields = ["title", "description", "priority", "status", "category"];
  const changes = {};
  for (const field of fields) {
    if (req.body?.[field] !== undefined) changes[field] = req.body[field];
  }
  if (!Object.keys(changes).length) {
    return res.status(400).json({ error: "Nothing to update" });
  }

  const ticket = await Ticket.findByIdAndUpdate(req.params.id, changes, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!ticket) return notFound(res);
  res.json(ticket);
});

router.delete("/:id", async (req, res) => {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) return notFound(res);
  res.status(204).end();
});

export default router;