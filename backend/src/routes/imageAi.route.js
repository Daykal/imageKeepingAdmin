import express from "express";
import { generateOrFetchImages } from "../controllers/imageAi.controller.js";
const router = express.Router();

router.post("/create",generateOrFetchImages);

export default router;
