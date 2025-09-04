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
  const apiKey = process.env.VITE_GROK_API_KEY; // Must match your .env

  try {
    const response = await axios.post(
      "https://api.x.ai/v1/chat/completions", // Grok endpoint
      {
        model: "grok-3", // Grok model
        messages: [{ role: "user", content: message }],
        max_tokens: 150,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    // This is the temporary debugging change.
    // It will now return the full Grok API error message to your curl command.
    console.error("Backend Grok error:", err.response?.data || err.message);
    res.status(500).json({ 
      error: "Error contacting Grok API",
      detailed_error: err.response?.data || err.message 
    });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
