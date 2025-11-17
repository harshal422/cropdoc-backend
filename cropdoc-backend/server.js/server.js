const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Weather API (frontend calls this)
app.get("/weather", async (req, res) => {
  const { lat, lon } = req.query;
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${process.env.WEATHER_KEY}&q=${lat},${lon}&days=5`;

  const response = await fetch(url);
  const data = await response.json();
  res.json(data);
});

// Gemini AI API
app.post("/gemini", async (req, res) => {
  const { prompt, image } = req.body;

  const geminiURL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${process.env.GEMINI_KEY}`;

  const response = await fetch(geminiURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            image ? { inlineData: { mimeType: "image/jpeg", data: image } } : null,
          ].filter(Boolean),
        },
      ],
    }),
  });

  const data = await response.json();
  res.json(data);
});

app.listen(10000, () => console.log("Backend running on 10000"));
