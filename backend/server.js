import express from "express";
import cors from "cors";
import ticketRoutes from "./routes/ticketRoutes.js";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Ticketing API is running" });
});

app.use("/api/tickets", ticketRoutes);

app.use((err, req, res, next) => {
  const badJson = err.type === "entity.parse.failed";
  res.status(err.status || 500).json({
    error: badJson ? "Invalid JSON" : "Something went wrong",
  });
});

await mongoose.connect(process.env.MONGODB_URI);
console.log("Connected to MongoDB");
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));