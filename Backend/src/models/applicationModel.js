import pool from "../config/db.js";
import { APPLICATION_STATUSES } from "../data/jobsData.js";

const sqlList = (items) => items.map((item) => `'${item}'`).join(", ");

export async function createApplicationsTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS applications (
id SERIAL PRIMARY KEY,
job_id INT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
status VARCHAR(20) NOT NULL DEFAULT 'pending'
CHECK (status IN (${sqlList(APPLICATION_STATUSES)})),
resume VARCHAR(500) NOT NULL,
message TEXT,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
UNIQUE (job_id, user_id)
)
`);
}

export async function findApplication(jobId, userId) {
  const result = await pool.query(
    "SELECT id FROM applications WHERE job_id = $1 AND user_id = $2",
    [jobId, userId],
  );
  return result.rows[0];
}

export async function createApplication(jobId, userId, resume, message) {
  const result = await pool.query(
    `INSERT INTO applications (job_id, user_id, resume, message)
VALUES ($1, $2, $3, $4)
RETURNING id, job_id, user_id, status, resume, message, created_at`,
    [jobId, userId, resume, message],
  );
  return result.rows[0];
}

export async function listApplicationsByUser(userId) {
  const result = await pool.query(
    `SELECT a.id, a.status, a.resume, a.message, a.created_at,
j.id AS job_id, j.title AS job_title, c.name AS company_name
FROM applications a
JOIN jobs j ON j.id = a.job_id
JOIN companies c ON c.id = j.company_id
WHERE a.user_id = $1
ORDER BY a.created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function listApplicationsForEmployer(employerId, status) {
  const params = [employerId];
  let filter = "";
  if (status) {
    params.push(status);
    filter = "AND a.status = $2";
  }
  const result = await pool.query(
    `SELECT a.id, a.status, a.resume, a.message, a.created_at,
j.id AS job_id, j.title AS job_title,
u.name AS applicant_name, u.email AS applicant_email, u.phone AS applicant_phone
FROM applications a
JOIN jobs j ON j.id = a.job_id
JOIN companies c ON c.id = j.company_id
JOIN users u ON u.id = a.user_id
WHERE c.user_id = $1 ${filter}
ORDER BY a.created_at DESC`,
    params,
  );
  return result.rows;
}

export async function findApplicationForEmployer(id, employerId) {
  const result = await pool.query(
    `SELECT a.id
FROM applications a
JOIN jobs j ON j.id = a.job_id
JOIN companies c ON c.id = j.company_id
WHERE a.id = $1 AND c.user_id = $2`,
    [id, employerId],
  );
  return result.rows[0];
}

export async function updateApplicationStatus(id, status) {
  const result = await pool.query(
    `UPDATE applications SET status = $1 WHERE id = $2
RETURNING id, job_id, user_id, status, resume, message, created_at`,
    [status, id],
  );
  return result.rows[0];
}
