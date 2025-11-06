// routes/userRoutes.js
import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    let user = await User.findOne({ email });

    if (user) {
      // --- THIS IS THE IMPROVEMENT ---
      // If user exists, check if the name is different and update it
      if (user.name !== name) {
        user.name = name;
        await user.save();
      }
      // --- End of improvement ---
    } else {
      // User doesn't exist, so create a new one
      user = new User({ name, email });
      await user.save();
    }

    res.json({ message: "Login successful", user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;