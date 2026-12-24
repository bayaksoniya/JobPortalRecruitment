import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";

const uploadDir = path.resolve("uploads", "profile-pictures");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDir),
  filename: (_req, file, callback) => {
    const extension = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" }[file.mimetype];
    callback(null, `${randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      callback(new AppError("Profile picture must be a JPG, PNG or WEBP image", 400));
      return;
    }
    callback(null, true);
  },
});

export function profilePictureUpload(req, res, next) {
  upload.single("profilePicture")(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      return next(new AppError(error.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or smaller" : "Only one profile picture can be uploaded", 400));
    }
    if (error) return next(error);
    if (!req.file) return next();

    const bytes = fs.readFileSync(req.file.path);
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isPng = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const isWebp = bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP";
    const matchesMime = (req.file.mimetype === "image/jpeg" && isJpeg) || (req.file.mimetype === "image/png" && isPng) || (req.file.mimetype === "image/webp" && isWebp);
    if (!matchesMime) {
      fs.unlinkSync(req.file.path);
      return next(new AppError("Uploaded file is not a valid JPG, PNG or WEBP image", 400));
    }
    req.file.publicPath = `/uploads/profile-pictures/${req.file.filename}`;
    next();
  });
}
