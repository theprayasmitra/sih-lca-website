import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const apiKey = process.env.VITE_GROK_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "API key not set in .env" });
  }

  try {
    const response = await axios.post(
      "https://api.x.ai/v1/chat/completions",
      {
        model: "grok-4",
        messages: [
          { role: "system", content: "You are Grok, a highly intelligent assistant." },
          { role: "user", content: message }
        ],
        stream: false
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Grok API error:", err.response?.data || err.message);
    res.status(500).json({
      error: "Error contacting Grok API",
      details: err.response?.data || err.message
    });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
