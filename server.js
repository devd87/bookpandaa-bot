require("dotenv").config();
const API_KEY = process.env.OPENAI_API_KEY;

const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.json());

app.post("/api/chat", async (req, res) => {
  const msg = req.body.message;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are BookPandaa assistant." },
        { role: "user", content: msg }
      ]
    })
  });

  const data = await response.json();
  res.json({ reply: data.choices[0].message.content });
});

app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

app.listen(3000, () => console.log("Server running"));