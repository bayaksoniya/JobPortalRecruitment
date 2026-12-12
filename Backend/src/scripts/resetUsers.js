import pool from "../config/db.js";
try {
  await pool.query(
    "DROP TABLE IF EXISTS applications, jobs, categories, companies, users CASCADE",
  );
  console.log("All tables dropped. Restart the server to create them again.");
} finally {
  await pool.end();
}
