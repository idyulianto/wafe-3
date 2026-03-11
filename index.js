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

// Generate Text
app.post("/generate-text", async (request, response) => {
  const { prompt } = request.body || {};

  if (!prompt) {
    return response.status(400).json("Belum ada pesan");
  }

  if (typeof prompt !== "string") {
    return response.status(400).json("Pesan harus teks ya");
  }

  try {
    const aiResponse = await ai.models.generateContent({
      model: GEMINI_MODEL.flash3,
      contents: prompt,
    });

    return response.status(200).json({
      message: aiResponse.text,
      metadata: aiResponse.usageMetadata,
    });
  } catch (error) {
    console.log(error);

    return response.status(500).json(error.message);
  }
});

// Generate Image
app.post(
  "/generate-from-image",
  upload.single("image"),
  async (request, response) => {
    const { prompt } = request.body || {};

    if (!prompt || !request.file) {
      return response.status(400).json("Pastikan prompt dan gambar terisi.");
    }

    if (typeof prompt !== "string") {
      return response.status(400).json("Pesan harus teks ya");
    }

    const file = request.file;
    const base64Image = file.buffer.toString("base64");
    const fileType = file.mimetype;

    try {
      const aiResponse = await ai.models.generateContent({
        model: GEMINI_MODEL.flash3,
        contents: [
          { text: prompt, type: "text" },
          { inlineData: { data: base64Image, mimeType: fileType } },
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

// Generate Document
app.post(
  "/generate-from-document",
  upload.single("document"),
  async (request, response) => {
    const { prompt } = request.body || {};

    if (!prompt || !request.file) {
      return response.status(400).json("Pastikan prompt dan dokumen terisi.");
    }

    if (typeof prompt !== "string") {
      return response.status(400).json("Pesan harus teks ya");
    }

    const file = request.file;
    const base64Document = file.buffer.toString("base64");
    const fileType = file.mimetype;

    try {
      const aiResponse = await ai.models.generateContent({
        model: GEMINI_MODEL.flash3,
        contents: [
          { text: prompt, type: "text" },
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

// Generate Audio
app.post(
  "/generate-from-audio",
  upload.single("audio"),
  async (request, response) => {
    const { prompt } = request.body || {};

    if (!prompt || !request.file) {
      return response.status(400).json("Pastikan prompt dan audio terisi.");
    }

    if (typeof prompt !== "string") {
      return response.status(400).json("Pesan harus teks ya");
    }

    const file = request.file;
    const base64Audio = file.buffer.toString("base64");
    const fileType = file.mimetype;

    try {
      const aiResponse = await ai.models.generateContent({
        model: GEMINI_MODEL.flash3,
        contents: [
          { text: prompt, type: "text" },
          { inlineData: { data: base64Audio, mimeType: fileType } },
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
