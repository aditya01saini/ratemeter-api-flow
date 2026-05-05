require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const path = require("path");
const redis = require("redis");

const app = express();
const PORT = process.env.PORT || 5000;

let redisClient;

// Connect Redis with retry and ignore if not available
const connectRedis = async () => {
  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
      socket: {
        connectTimeout: 2000,
        reconnectStrategy: (retries) => {
          if (retries > 3) return null;
          return Math.min(retries * 100, 2000);
        },
      },
    });
    await redisClient.connect();
    console.log("✅ Redis connected");
  } catch (err) {
    console.log("⚠️ Redis unavailable - rate limiting disabled");
    redisClient = null;
  }
};

connectRedis();

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);
app.use(express.json());

// Global rate limiting (IP based)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/meterflow")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// Routes
app.use("/api/keys", require("./backend/routes/apiKeys"));
app.use("/api/proxy", require("./backend/routes/proxy"));
app.use("/api/usage", require("./backend/routes/usage"));

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "MeterFlow API Billing Platform v1.0 ✅",
    redis: !!redisClient,
    mongo: mongoose.connection.readyState === 1,
  });
});

// Production static serve
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend/build")));
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "frontend", "build", "index.html")),
  );
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
