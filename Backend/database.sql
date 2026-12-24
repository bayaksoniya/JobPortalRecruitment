-- CareerConnect Sprint 1 (PostgreSQL / pgAdmin 4)
-- Create database db_careerconnect, open its Query Tool, then run this script.
-- The server also creates all of this automatically on start.

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(15),
  profile_picture TEXT,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'job_seeker'
    CHECK (role IN ('admin', 'job_seeker', 'employer')),
  status VARCHAR(20) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'flagged')),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS companies (
  id SERIAL PRIMARY KEY,
  user_id INT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  address VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  company_id INT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  category_id INT NOT NULL REFERENCES categories(id),
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(100) NOT NULL,
  job_type VARCHAR(20) NOT NULL DEFAULT 'full_time'
    CHECK (job_type IN ('full_time', 'part_time', 'shift', 'contract', 'internship')),
  salary_min INT CHECK (salary_min >= 0),
  salary_max INT CHECK (salary_max >= 0),
  skills TEXT[] NOT NULL DEFAULT '{}',
  deadline DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  job_id INT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'shortlisted', 'rejected')),
  resume VARCHAR(500) NOT NULL,
  message TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, user_id)
);

INSERT INTO categories (name, description) VALUES
  ('IT', 'Software, web and IT support jobs'),
  ('Teaching', 'School, college and training jobs'),
  ('Health', 'Hospital, clinic and care jobs'),
  ('Business', 'Sales, finance and management jobs'),
  ('Design', 'Graphic, UI/UX and creative jobs')
ON CONFLICT (name) DO NOTHING;
