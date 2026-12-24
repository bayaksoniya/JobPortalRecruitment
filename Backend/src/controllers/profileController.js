import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";
import { updateAccount, setProfilePicture, deleteUser } from "../models/userModel.js";
import { COOKIE_NAME, clearCookieOptions } from "../utils/token.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^9[78]\d{8}$/;

async function removeStoredPicture(url) {
  if (!url?.startsWith("/uploads/profile-pictures/")) return;
  const filePath = path.resolve("uploads", "profile-pictures", path.basename(url));
  await fs.unlink(filePath).catch(() => {});
}

export async function updateProfile(req, res) {
  const { name, email, phone } = req.body ?? {};
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    throw new AppError("Name must be between 2 and 100 characters", 400);
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    throw new AppError("A valid email is required", 400);
  }
  if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
    throw new AppError("Phone must be a valid Nepali mobile number (98XXXXXXXX)", 400);
  }
  const user = await updateAccount(req.user.id, {
    name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(),
  });
  res.json({ message: "Profile updated", user });
}

export async function updateProfilePicture(req, res) {
  if (!req.file) throw new AppError("Choose a profile picture to upload", 400);
  const oldPicture = req.user.profile_picture;
  const user = await setProfilePicture(req.user.id, req.file.publicPath);
  await removeStoredPicture(oldPicture);
  res.json({ message: "Profile picture updated", user });
}

export async function removeOwnAccount(req, res) {
  await deleteUser(req.user.id);
  await removeStoredPicture(req.user.profile_picture);
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Account deleted" });
}
