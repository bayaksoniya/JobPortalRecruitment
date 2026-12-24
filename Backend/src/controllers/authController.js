import bcrypt from "bcryptjs";
import fs from "node:fs/promises";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import { createAccount, findByEmail } from "../models/userModel.js";
import { findCompanyByUserId } from "../models/companyModel.js";

const discardUploadedPicture = (req) => req.file?.path ? fs.unlink(req.file.path).catch(() => {}) : Promise.resolve();

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    await discardUploadedPicture(req);
    throw new AppError(error, 400);
  }
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const phone = req.body.phone.trim();
  const role = req.body.role ?? "job_seeker";
  const existing = await findByEmail(email);
  if (existing) {
    await discardUploadedPicture(req);
    throw new AppError("Email already registered", 409);
  }
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  if (role !== "admin" && !req.file) {
    throw new AppError("A profile picture is required", 400);
  }
  let user;
  try {
    user = await createAccount({ name, email, phone, passwordHash, role, profilePicture: req.file?.publicPath ?? null });
  } catch (createError) {
    await discardUploadedPicture(req);
    throw createError;
  }
  res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;
  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  if (req.body.role && user.role !== req.body.role) {
    const roleName = user.role.replace("_", " ");
    throw new AppError(`This account is registered as ${roleName}. Select that role to log in.`, 403);
  }
  if (user.status === "flagged") {
    throw new AppError("Your account has been flagged. Contact the admin", 403);
  }
  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function me(req, res) {
  const user = { ...req.user };
  if (user.role === "employer") {
    user.company = await findCompanyByUserId(user.id);
  }
  res.json({ user });
}
