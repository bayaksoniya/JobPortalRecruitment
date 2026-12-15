import pool from "../config/db.js";
import { JOB_TYPES } from "../data/jobsData.js";

const sqlList = (items) => items.map((item) => `'${item}'`).join(", ");

export async function createJobsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS jobs (
id SERIAL PRIMARY KEY,
company_id INT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
category_id INT NOT NULL REFERENCES categories(id),
title VARCHAR(150) NOT NULL,
description TEXT NOT NULL,
location VARCHAR(100) NOT NULL,
job_type VARCHAR(20) NOT NULL DEFAULT 'full_time'
CHECK (job_type IN (${sqlList(JOB_TYPES)})),
salary_min INT CHECK (salary_min >= 0),
salary_max INT CHECK (salary_max >= 0),
skills TEXT[] NOT NULL DEFAULT '{}',
deadline DATE NOT NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

const JOB_SELECT = `
SELECT j.id, j.title, j.description, j.location, j.job_type,
j.salary_min, j.salary_max, j.skills,
to_char(j.deadline, 'YYYY-MM-DD') AS deadline,
(j.deadline >= CURRENT_DATE) AS is_open,
j.created_at,
j.company_id, c.name AS company_name, c.user_id AS owner_id,
j.category_id, cat.name AS category_name
FROM jobs j
JOIN companies c ON c.id = j.company_id
JOIN categories cat ON cat.id = j.category_id`;

export async function searchJobs({ q, location, category, type }) {
  const conditions = ["j.deadline >= CURRENT_DATE"];
  const params = [];
  if (q) {
    params.push(`%${q}%`);
    const i = params.length;
    conditions.push(
      `(j.title ILIKE $${i} OR c.name ILIKE $${i} OR array_to_string(j.skills, ' ') ILIKE $${i})`,
    );
  }
  if (location) {
    params.push(`%${location}%`);
    conditions.push(`j.location ILIKE $${params.length}`);
  }
  if (category) {
    params.push(category);
    conditions.push(`LOWER(cat.name) = LOWER($${params.length})`);
  }
  if (type) {
    params.push(type);
    conditions.push(`j.job_type = $${params.length}`);
  }
  const result = await pool.query(
    `${JOB_SELECT} WHERE ${conditions.join(" AND ")} ORDER BY j.created_at DESC`,
    params,
  );
  return result.rows;
}

export async function listAllJobs() {
  const result = await pool.query(`${JOB_SELECT} ORDER BY j.created_at DESC`);
  return result.rows;
}

export async function findJobById(id) {
  const result = await pool.query(`${JOB_SELECT} WHERE j.id = $1`, [id]);
  return result.rows[0];
}

export async function listJobsByCompany(companyId) {
  const result = await pool.query(
    `${JOB_SELECT} WHERE j.company_id = $1 ORDER BY j.created_at DESC`,
    [companyId],
  );
  return result.rows;
}

export async function insertJob(companyId, f) {
  const result = await pool.query(
    `INSERT INTO jobs
(company_id, category_id, title, description, location, job_type,
salary_min, salary_max, skills, deadline)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
RETURNING id`,
    [
      companyId,
      f.categoryId,
      f.title,
      f.description,
      f.location,
      f.jobType,
      f.salaryMin,
      f.salaryMax,
      f.skills,
      f.deadline,
    ],
  );
  return findJobById(result.rows[0].id);
}

export async function updateJobById(id, f) {
  await pool.query(
    `UPDATE jobs SET
category_id = $1, title = $2, description = $3, location = $4,
job_type = $5, salary_min = $6, salary_max = $7, skills = $8, deadline = $9
WHERE id = $10`,
    [
      f.categoryId,
      f.title,
      f.description,
      f.location,
      f.jobType,
      f.salaryMin,
      f.salaryMax,
      f.skills,
      f.deadline,
      id,
    ],
  );
  return findJobById(id);
}

export async function deleteJobById(id) {
  await pool.query("DELETE FROM jobs WHERE id = $1", [id]);
}
