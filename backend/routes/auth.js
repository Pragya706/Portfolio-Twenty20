const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ email, password });
    await user.save();

    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", email });
});

// Profile (MongoDB-backed portfolio data)
router.get("/profile/:email", async (req, res) => {
  const user = await User.findOne({ email: req.params.email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    email: user.email,
    about: "Aspiring Software Developer",
    skills: ["HTML", "CSS", "JavaScript", "MongoDB"],
    projects: ["Twenty20 Assessment Web App"]
  });
});

module.exports = router;
