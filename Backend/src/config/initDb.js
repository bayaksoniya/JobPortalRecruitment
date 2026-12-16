import { ensureDatabase, testConnection } from "./db.js";
import { CATEGORIES } from "../data/jobsData.js";
import { createUsersTable } from "../models/userModel.js";
import { createCompaniesTable } from "../models/companyModel.js";
import {
  createCategoriesTable,
  seedCategories,
} from "../models/categoryModel.js";
import { createJobsTable } from "../models/jobModel.js";
import { createApplicationsTable } from "../models/applicationModel.js";
import { seedAdmin } from "./seedAdmin.js";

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
