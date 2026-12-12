<<<<<<< HEAD
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";

export const ROLES = {
  SEEKER: "seeker",
  EMPLOYER: "employer",
  ADMIN: "admin",
};

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  req.userId = decoded.id;
  req.userRole = decoded.role;
=======
import { AppError } from "../utils/AppError.js";
import { verifyToken, COOKIE_NAME } from "../utils/token.js";
import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const header = req.headers.authorization;
  const token =
    req.cookies?.[COOKIE_NAME] ||
    (header?.startsWith("Bearer ") ? header.slice(7) : null);
  if (!token) {
    throw new AppError("Please log in first", 401);
  }
  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new AppError("Session is invalid or expired", 401);
  }
  const user = await findById(payload.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  if (user.status === "flagged") {
    throw new AppError("Your account has been flagged. Contact the admin", 403);
  }
  req.user = user;
>>>>>>> Sprint1
  next();
}

export function restrictTo(...roles) {
  return (req, res, next) => {
<<<<<<< HEAD
    if (!req.userRole || !roles.includes(req.userRole)) {
=======
    if (!roles.includes(req.user.role)) {
>>>>>>> Sprint1
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}
<<<<<<< HEAD

export const seekerOnly = restrictTo(ROLES.SEEKER);
export const employerOnly = restrictTo(ROLES.EMPLOYER);
export const adminOnly = restrictTo(ROLES.ADMIN);
=======
>>>>>>> Sprint1
