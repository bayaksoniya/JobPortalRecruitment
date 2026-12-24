import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";
import { parseId, validateUserStatus } from "../utils/validator.js";
import { ROLES } from "../data/jobsData.js";
import {
  findById,
  listUsers,
  setUserStatus,
  deleteUser,
  getStats,
} from "../models/userModel.js";

async function getManageableUser(req) {
  const user = await findById(parseId(req.params.id));
  if (!user) {
    throw new AppError("User not found", 404);
  }
  if (user.role === "admin") {
    throw new AppError("Admin accounts cannot be changed here", 403);
  }
  return user;
}

export async function getAdminStats(req, res) {
  res.json(await getStats());
}

export async function getUsers(req, res) {
  const role = typeof req.query.role === "string" ? req.query.role : undefined;
  if (role && !ROLES.includes(role)) {
    throw new AppError(`Role must be one of: ${ROLES.join(", ")}`, 400);
  }
  const users = await listUsers(role);
  res.json({ count: users.length, users });
}

export async function changeUserStatus(req, res) {
  const user = await getManageableUser(req);
  const status = req.body?.status;
  const error = validateUserStatus(status);
  if (error) {
    throw new AppError(error, 400);
  }
  const updated = await setUserStatus(user.id, status);
  res.json({ message: `User marked as ${status}`, user: updated });
}

export async function removeUser(req, res) {
  const user = await getManageableUser(req);
  const deleted = await deleteUser(user.id);
  if (deleted?.profile_picture?.startsWith("/uploads/profile-pictures/")) {
    await fs.unlink(path.resolve("uploads", "profile-pictures", path.basename(deleted.profile_picture))).catch(() => {});
  }
  res.json({ message: "User deleted" });
}
