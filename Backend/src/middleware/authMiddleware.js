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
  next();
}

export function restrictTo(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}
