
import express from "express";
import TeamMember from "../models/TeamMember.js";

const router = express.Router();

// GET: Fetch all team members
router.get("/", async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: -1 });
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET: Fetch a single team member
router.get("/:id", async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res.status(200).json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST: Add a team member
router.post("/", async (req, res) => {
  try {
    const newMember = await TeamMember.create(req.body);
    res.status(201).json(newMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Update a team member
router.put("/:id", async (req, res) => {
  try {
    const updatedMember = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMember) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res.status(200).json(updatedMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Remove a team member
router.delete("/:id", async (req, res) => {
  try {
    const deletedMember = await TeamMember.findByIdAndDelete(req.params.id);

    if (!deletedMember) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res.status(200).json({
      message: "Team member deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
