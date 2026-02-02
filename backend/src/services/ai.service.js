import { parseImageFileName } from "../utils/parseImageFileName.js";
import path from "path";
import OpenAI from "openai";
import fs from "fs";
import fsPromises from "fs/promises";
import sharp from "sharp";
import predefinedSizeLimits from "./predefinedPrompts.js";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CHANGE IMAGE PATH IF NEEDED
const imagePath = path.join(__dirname, "../../../images");
fs.mkdirSync(imagePath, { recursive: true });
fs.mkdirSync(path.join(imagePath, "input"), { recursive: true });
const MAXAMOUNT = 3;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// AN EXAMPLE OF CALLING IMAGE GENERATOR, GIVE THIS INPUTS IN API CALLS
/*
await generateImage(
  "Hat-beanieslouchy-extremecold-BlackRed-motif-12", // image description
  6, // width
  7, // height
  2, // amount
  "https://motif.knittedforyou.com/437-product_main_2x/sweet-little-owlgaestgdsf.jpg", // motiflink
  );
  */

export async function generateImage(
  imageDescription,
  width = 60,
  height = 90,
  amount,
  motifImageLink,
) {
  const safeAmount = Math.min(MAXAMOUNT, Math.max(1, Number(amount) || 1));
  let { method, item, model, warmth, colors, motifid } =
    parseImageFileName(imageDescription);
  method = method || "knitted";
  warmth = warmth || "lightautumn";
  if (!motifImageLink) {
    try {
      const generatedPrompt =
        `High quality product photo of a ${method} ${item} in shape of ${model}, ` +
        `suitable for ${warmth} warmth, in the colors ${colors.join(", ")}, shown in a simple modern environment.`;

      for (let i = 0; i < safeAmount; i++) {
        const baseFilename = `${item}-${model}-${warmth}-${colors.join("-")}-${method}-${Date.now()}`;
        const response = await openai.images.generate({
          model: "dall-e-3",
          prompt: generatedPrompt,
          n: 1,
          size: "1024x1024",
          response_format: "b64_json",
        });
        const fullPathFileName = path.join(imagePath, baseFilename);
        await saveBase64ImageAsWebp(
          response.data[0].b64_json,
          fullPathFileName,
        );
      }
    } catch (error) {
      console.error("Error generating image:", error);
      throw error;
    }
  } else {
    try {
      for (let i = 0; i < safeAmount; i++) {
        const baseFilename = `${item}-${model}-${warmth}-${colors.join("-")}-${method}-${Date.now()}-${i}`;

        await generateItemWithMotif(
          motifid,
          width,
          height,
          motifImageLink,
          baseFilename,
        );
      }
    } catch (error) {
      console.error("Error generating image:", error);
      throw error;
    }
  }
  return;
}

function findMatchingImages(width, height) {
  return predefinedSizeLimits.filter(
    (entry) =>
      width >= entry["minWidth"] &&
      width <= entry["maxWidth"] &&
      height >= entry["minHeight"] &&
      height <= entry["maxHeight"],
  );
}

async function toDataURI(source) {
  let buffer;
  let mimeType = "image/png";

  if (/^https?:\/\//i.test(source)) {
    // Remote URL
    const res = await fetch(source);
    if (!res.ok) {
      throw new Error(
        `Failed to fetch ${source}: ${res.status} ${res.statusText}`,
      );
    }
    buffer = Buffer.from(await res.arrayBuffer());

    // Try to grab MIME type from response header
    const ct = res.headers.get("content-type");
    if (ct) mimeType = ct.split(";")[0].trim();
  } else {
    buffer = await fsPromises.readFile(source);
  }
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}
async function saveBase64ImageAsWebp(base64Data, fullPathFileName) {
  try {
    const buffer = Buffer.from(base64Data, "base64");
    const convertBuffer = await sharp(buffer).toFormat("webp").toBuffer();
    fs.writeFileSync(fullPathFileName + ".webp", convertBuffer);
  } catch (err) {
    console.error("Error saving image:", err);
    throw err;
  }
}

async function generateItemWithMotif(
  motifid,
  width,
  height,
  motifImageLink,
  baseFilename,
) {
  try {
    const matchingImages = findMatchingImages(width, height);
    if (!matchingImages || matchingImages.length == 0) {
      throw new Error(
        "No matching input image found for motifId:" +
          motifid +
          " - W:" +
          width +
          " X H:" +
          height,
      );
    }
    // take a random item from matching images
    const choiceAsInput =
      matchingImages[Math.floor(Math.random() * matchingImages.length)];
    const ModelToPutMotifOn = path.join(
      imagePath,
      "input",
      choiceAsInput.imageName,
    );
    console.log(choiceAsInput);
    console.log(choiceAsInput.prompt(width, height));

    const dataUriModel = await toDataURI(ModelToPutMotifOn);
    const dataUriMotif = await toDataURI(motifImageLink);

    const response = await openai.responses.create({
      model: "gpt-5",
      input: [
        {
          role: "user",
          content: [
            { type: "input_text", text: choiceAsInput.prompt(width, height) },
            { type: "input_image", image_url: dataUriModel },
            { type: "input_image", image_url: dataUriMotif },
          ],
        },
      ],
      tools: [
        { model: "gpt-image-1", type: "image_generation", size: "1024x1024" },
      ],
    });

    const imageItem = response.output.find(
      (item) => item.type === "image_generation_call",
    );
    if (!imageItem) {
      console.error(
        "No image returned. Full response:",
        JSON.stringify(response, null, 2),
      );
      return;
    }
    const fullPathFileName = path.join(imagePath, baseFilename);
    await saveBase64ImageAsWebp(imageItem.result, fullPathFileName);
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
}
