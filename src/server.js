import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI server is running");
});

app.post("/api/ai/chat", (req, res) => {
  const { message } = req.body;
  res.json({ reply: `AI received: ${message}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`AI server running on port ${PORT}`);
});
