const express = require("express");
const router = express.Router();
const ApiKey = require("../models/ApiKey");

// Generate new API key
router.post("/", async (req, res) => {
  try {
    const { name, rateLimit, userId } = req.body;
    const key = `mf_${Math.random().toString(36).substr(2, 16).toUpperCase()}`;
    const apiKey = new ApiKey({ key, name, rateLimit, userId });
    await apiKey.save();
    res.json({ success: true, apiKey });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's API keys
router.get("/user/:userId", async (req, res) => {
  try {
    const apiKeys = await ApiKey.find({ userId: req.params.userId });
    res.json(apiKeys);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
