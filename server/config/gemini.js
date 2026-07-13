const { GoogleGenerativeAI } = require("@google/generative-ai");

if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "WARNING: GEMINI_API_KEY is not set. AI workout generation will fail until it is configured in .env"
  );
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// gemini-3.5-flash is fast + free-tier friendly; swap to gemini-3.5-pro for higher quality
const model = genAI.getGenerativeModel({
  model: "gemini-3.5-flash",
  generationConfig: {
    responseMimeType: "application/json",
  },
});

module.exports = model;
