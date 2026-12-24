import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "node:path";
import "dotenv/config";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import categoriesRoutes from "./src/routes/categoriesRoutes.js";
import jobsRoutes from "./src/routes/jobsRoutes.js";
import applicationsRoutes from "./src/routes/applicationsRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.resolve("uploads"), { fallthrough: false, maxAge: "1d" }));
app.use(logger);

app.get("/", (req, res) => {
  res.send("CareerConnect backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "The server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "CareerConnect - Job Portal and Recruitment Management System",
    version: "sprint-1",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profile", profileRoutes);
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started at ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  }
}
start();
