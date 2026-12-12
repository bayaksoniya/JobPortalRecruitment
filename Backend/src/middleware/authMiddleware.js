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
  next();
}

export function restrictTo(...roles) {
  return (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}

export const seekerOnly = restrictTo(ROLES.SEEKER);
export const employerOnly = restrictTo(ROLES.EMPLOYER);
export const adminOnly = restrictTo(ROLES.ADMIN);