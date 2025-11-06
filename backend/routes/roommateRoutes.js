import express from "express";
import Roommate from "../models/Roommate.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Roommate.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    const newRoommate = new Roommate(req.body);
    await newRoommate.save();
    res.json({ message: "Roommate added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
