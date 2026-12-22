import pool from "../config/db.js";

export async function createCompaniesTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS companies (
id SERIAL PRIMARY KEY,
user_id INT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) NOT NULL,
address VARCHAR(255),
description TEXT,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

export async function findCompanyByUserId(userId) {
  const result = await pool.query("SELECT * FROM companies WHERE user_id = $1", [
    userId,
  ]);
  return result.rows[0];
}

export async function findCompanyById(id) {
  const result = await pool.query("SELECT id, name FROM companies WHERE id = $1", [id]);
  return result.rows[0];
}

export async function listCompanies() {
  const result = await pool.query("SELECT id, name FROM companies ORDER BY name");
  return result.rows;
}
