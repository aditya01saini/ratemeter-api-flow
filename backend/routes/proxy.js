const express = require("express");
const axios = require("axios");
const UsageLog = require("../models/UsageLog");
const rateLimitMiddleware = require("../middleware/rateLimit");
const router = express.Router();

router.use(rateLimitMiddleware);

// Proxy to PokeAPI for usage tracking
router.get("/pokeapi/:path*", async (req, res) => {
  try {
    const apiKey = req.headers["x-api-key"];
    const response = await axios.get(
      `https://pokeapi.co/api/v2/${req.params.path}${req.url.includes("?") ? req.url.split("?")[1] : ""}`,
    );

    // Log usage
    const log = new UsageLog({
      apiKey,
      endpoint: req.originalUrl,
      method: req.method,
      statusCode: 200,
      responseTime: Date.now() - req.startTime,
    });
    await log.save();

    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ error: error.message });
  }
});

module.exports = router;
