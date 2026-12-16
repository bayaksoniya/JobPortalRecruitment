import bcrypt from "bcryptjs";
import { findByEmail, createAdmin } from "../models/userModel.js";

export async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return;

  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (await findByEmail(email)) return;

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await createAdmin(ADMIN_NAME || "Admin", email, passwordHash);
  console.log("Admin account created");
}
