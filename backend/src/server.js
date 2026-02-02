import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js";
import imageRoute from "./routes/image.route.js";
import imageAiRoute from "./routes/imageAi.route.js";
import { protectRoute } from "./middlewares/auth.middleware.js";
dotenv.config();


import path from "path";
import { fileURLToPath } from "url";

const HOST = process.env.HOST || '0.0.0.0';

const app = express();

app.use((req, _res, next) => {
  console.log('REQ:', req.method, req.path, req.query);
  next();
});

app.get('/health', (_, res) => res.send('ok'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve the real image files under /api/images
const imagePath = path.join(__dirname, "..", "..", "images");
console.log("Serving images from:", imagePath);
app.use("/images", express.static(imagePath));


app.use(cors({

    origin: ['http://localhost:5175'],
    credentials: true 

}));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const port = process.env.PORT || 3000;

app.use("/api/auth", authRoute);
app.use("/api/image", protectRoute, imageRoute);
app.use("/api/ai", imageAiRoute);

app.listen(port, HOST, () => {
    console.log(`Server running on http://${HOST}:${port}`);
});
