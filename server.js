require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const portfolioData = require("./portfolioData");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://portfolio.aroldtsatio.com",
    ],
  })
);

app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ error: "Message is required." });
  }

  try {
    const response = await client.responses.create({
      model: "gpt-5.4-mini",
      input: `
You are the portfolio assistant of Arold Awoubeng Tsatio.

Use the information below to answer questions about Arold's background, skills, projects, and profile.

Keep answers concise, professional, and easy to read.
When relevant, mention technologies, responsibilities, and project goals.

${portfolioData}

User question:
${userMessage}
`,
      max_output_tokens: 300,
    });

    res.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({
      error: "Something went wrong while generating the response.",
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});