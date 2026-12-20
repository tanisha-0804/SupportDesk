
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import teamMemberRoutes from "./routes/teamMemberRoutes.js";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// API Routes
app.use("/api/tickets", ticketRoutes);
app.use("/api/team-members", teamMemberRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("SupportDesk Backend is Running!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
