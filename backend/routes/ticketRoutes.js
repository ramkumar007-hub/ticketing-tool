import { Router } from "express";
import { tickets } from "../data/tickets.js";
import { validateTicket } from "../middleware/validateTicket.js";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json(tickets);
});

router.get("/:id", (req, res) => {
  const ticket = tickets.find((t) => t.id === Number(req.params.id));
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.status(200).json(ticket);
});

router.post("/", validateTicket, (req, res) => {
  const { title, description, priority, category, status = "OPEN" } = req.body;
  const ticket = { id: Date.now(), title, description, priority, category, status };
  tickets.push(ticket);
  res.status(201).json(ticket);
});

router.put("/:id", validateTicket, (req, res) => {
  const ticket = tickets.find((t) => t.id === Number(req.params.id));
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });

  const fields = ["title", "description", "priority", "status", "category"];
  const sent = fields.filter((field) => req.body?.[field] !== undefined);
  if (!sent.length) return res.status(400).json({ error: "Nothing to update" });

  for (const field of sent) ticket[field] = req.body[field];
  res.status(200).json(ticket);
});

router.delete("/:id", (req, res) => {
  const index = tickets.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Ticket not found" });

  tickets.splice(index, 1);
  res.status(204).end();
});
export default router;