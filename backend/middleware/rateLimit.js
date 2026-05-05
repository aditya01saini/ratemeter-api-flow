const redis = require("redis");

let client = null;

const connectRedis = async () => {
  if (client) return;
  try {
    client = redis.createClient({
      url: process.env.REDIS_URL || "redis://localhost:6379",
      socket: {
        connectTimeout: 1000,
        reconnectStrategy: false,
      },
    });
    await client.connect();
  } catch (err) {
    console.log("Rate limit middleware: Redis unavailable");
    client = null;
  }
};

const rateLimitMiddleware = async (req, res, next) => {
  await connectRedis();
  const key = req.headers["x-api-key"];
  if (!key) return res.status(401).json({ error: "API key required" });

  if (!client) {
    console.log("No Redis - skipping rate limit");
    return next();
  }

  try {
    const now = Date.now();
    const windowMs = 60 * 1000;
    const data = await client.get(key);
    let requests = data ? JSON.parse(data) : [];
    requests = requests.filter((time) => time > now - windowMs);

    if (requests.length >= 100) {
      return res.status(429).json({ error: "Rate limit exceeded" });
    }

    requests.push(now);
    await client.set(key, JSON.stringify(requests), { EX: 60 });
    next();
  } catch (err) {
    console.log("Rate limit error:", err.message);
    next();
  }
};

module.exports = rateLimitMiddleware;
