import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const completion = await client.responses.create({
      model: "gpt-3.5-turbo", 
      input: [
        { role: "system", content: "You are a friendly bunny that teaches about iron intake and menstrual health." },
        { role: "user", content: userMessage }
      ]
    });

    const reply = completion.output_text;
    if (!reply) throw new Error("No AI reply");

    res.json({ reply });
  } catch (error) {
    console.error("FULL ERROR:", JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
    res.status(500).json({ error: error?.message || JSON.stringify(error) });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});