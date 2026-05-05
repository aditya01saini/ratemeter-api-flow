const mongoose = require("mongoose");

const apiKeySchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  rateLimit: { type: Number, default: 100 }, // requests per minute
  usage: [{ timestamp: Date, count: Number }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ApiKey", apiKeySchema);
