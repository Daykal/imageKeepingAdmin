import {
  getImagesFlexible,
  filterImagesByKeyword,
  getImagesData,
} from "./image.controller.js";
import { imageDir } from "./image.controller.js";
import { generateImage } from "../services/ai.service.js";
export async function generateOrFetchImages(req, res) {
  console.log(req.body);
  try {
    const {
      imageName,
      width,
      height,
      amount,
      needsGeneration,
      motifImageLink,
    } = req.body;

    if (!imageName || !amount || needsGeneration === undefined) {
      return res
        .status(400)
        .send(
          "imageName(string), amount(int) and needsGeneration(boolean) are required",
        );
    }

    const minAmount = 1;
    const maxAmount = 5;
    const clampedAmount = Math.min(
      Math.max(Number(amount), minAmount),
      maxAmount,
    );
    const shouldGenerate =
      needsGeneration === true || needsGeneration === "true";

    const existingImages = await getImagesFlexible(imageDir, {
      includeMain: false,
      onlySubfolders: [],
      excludeSubfolders: "removed",
    });
    const matchingImages = filterImagesByKeyword(existingImages, imageName);

    // If enough images exist and generation is not required, return them
    if (!shouldGenerate || matchingImages.length >= clampedAmount) {
      const limitedImages = matchingImages.slice(0, clampedAmount);
      return res.status(200).send(getImagesData(req, limitedImages));
    }
    const missingAmount = clampedAmount - matchingImages.length;
    try {
      await generateImage(
        imageName,
        width,
        height,
        missingAmount,
        motifImageLink,
      );
      res.send({
        message: "Image generation completed. Refresh to see new images.",
      });
    } catch (err) {
      console.error("API generate image error:", err);
      res.status(500).send({
        error: "Failed to generate images.",
        message: err.message,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
}
