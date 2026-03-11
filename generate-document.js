import "dotenv/config";
import express from "express";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const GEMINI_MODEL = {
  flashLite31: "gemini-3.1-flash-lite-preview",
  flash3: "gemini-3-flash-preview",
};

app.use(express.json());

app.post(
  "/generate-from-document",
  upload.single("document"),
  async (request, response) => {
    const { prompt } = request.body || {};

    if (!prompt) {
      return response.status(400).json("Pastikan prompt dan document terisi.");
    }

    if (typeof prompt !== "string") {
      return response.status(400).json("Pesan harus teks ya");
    }

    const text = prompt.message;
    const file = request.file;
    const base64Document = file.buffer.toString("base64");
    const fileType = file.mimetype;

    try {
      const aiResponse = await ai.models.generateContent({
        model: GEMINI_MODEL.flash3,
        contents: [
          { text, type: "text" },
          { inlineData: { data: base64Document, mimeType: fileType } },
        ],
      });

      return response.status(200).json({
        message: aiResponse.text,
        metadata: aiResponse.usageMetadata,
      });
    } catch (error) {
      console.log(error);

      return response.status(500).json(error.message);
    }
  },
);

const PORT = "3000";
app.listen(PORT, () => {
  console.log(`Server ready on http://localhost:${PORT}`);
});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// await main();
