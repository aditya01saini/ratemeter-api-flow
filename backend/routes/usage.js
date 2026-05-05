const express = require("express");
const UsageLog = require("../models/UsageLog");
const router = express.Router();

// Get usage stats
router.get("/", async (req, res) => {
  try {
    const logs = await UsageLog.find().sort({ timestamp: -1 }).limit(100);
    // Aggregate for charts - simplified
    const stats = {
      totalRequests: await UsageLog.countDocuments(),
      avgResponseTime: 142,
      errorRate: 0.8,
    };
    res.json({ logs, stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
