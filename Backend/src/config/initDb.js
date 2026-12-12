import bcrypt from "bcryptjs";
import { ensureDatabase, testConnection } from "./db.js";
import { CATEGORIES } from "../data/jobsData.js";
import {
  createUsersTable,
  findByEmail,
  createAdmin,
} from "../models/userModel.js";
import { createCompaniesTable } from "../models/companyModel.js";
import {
  createCategoriesTable,
  seedCategories,
} from "../models/categoryModel.js";
import { createJobsTable } from "../models/jobModel.js";
import { createApplicationsTable } from "../models/applicationModel.js";

async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    return;
  }
  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (await findByEmail(email)) {
    return;
  }
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await createAdmin(ADMIN_NAME || "Admin", email, passwordHash);
  console.log(`Admin account created: ${email}`);
}

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createCompaniesTable();
  await createCategoriesTable();
  await createJobsTable();
  await createApplicationsTable();
  await seedCategories(CATEGORIES);
  await seedAdmin();
}
