import pool from "../config/db.js";
import { ROLES, USER_STATUSES } from "../data/jobsData.js";

const sqlList = (items) => items.map((item) => `'${item}'`).join(", ");

export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
phone VARCHAR(15),
password_hash TEXT NOT NULL,
profile_picture TEXT,
role VARCHAR(20) NOT NULL DEFAULT 'job_seeker'
CHECK (role IN (${sqlList(ROLES)})),
status VARCHAR(20) NOT NULL DEFAULT 'active'
CHECK (status IN (${sqlList(USER_STATUSES)})),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture TEXT");
}

const PUBLIC_COLUMNS = "id, name, email, phone, role, status, profile_picture, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createAccount({ name, email, phone, passwordHash, role, profilePicture = null }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO users (name, email, phone, password_hash, role, profile_picture)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING ${PUBLIC_COLUMNS}`,
      [name, email, phone, passwordHash, role, profilePicture],
    );
    const user = result.rows[0];
    if (role === "employer") {
      await client.query(
        "INSERT INTO companies (user_id, name, email) VALUES ($1, $2, $3)",
        [user.id, name, email],
      );
    }
    await client.query("COMMIT");
    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function updateAccount(id, { name, email, phone }) {
  const result = await pool.query(
    `UPDATE users SET name = $1, email = $2, phone = $3 WHERE id = $4 RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone, id],
  );
  return result.rows[0];
}

export async function setProfilePicture(id, profilePicture) {
  const result = await pool.query(
    `UPDATE users SET profile_picture = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [profilePicture, id],
  );
  return result.rows[0];
}

export async function createAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
VALUES ($1, $2, $3, 'admin')`,
    [name, email, passwordHash],
  );
}

export async function listUsers(role) {
  if (role) {
    const result = await pool.query(
      `SELECT ${PUBLIC_COLUMNS} FROM users WHERE role = $1 ORDER BY id`,
      [role],
    );
    return result.rows;
  }
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`,
  );
  return result.rows;
}

export async function setUserStatus(id, status) {
  const result = await pool.query(
    `UPDATE users SET status = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [status, id],
  );
  return result.rows[0];
}

export async function deleteUser(id) {
  await pool.query("DELETE FROM users WHERE id = $1", [id]);
}

export async function getStats() {
  const result = await pool.query(`
SELECT
(SELECT COUNT(*) FROM users)::int AS users,
(SELECT COUNT(*) FROM jobs)::int AS jobs,
(SELECT COUNT(*) FROM categories)::int AS categories,
(SELECT COUNT(*) FROM applications)::int AS applications,
(SELECT COUNT(*) FROM users WHERE status = 'flagged')::int AS flagged_accounts
`);
  return result.rows[0];
}
