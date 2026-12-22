import { AppError } from "../utils/AppError.js";
import { parseId, validateJob } from "../utils/validator.js";
import { JOB_TYPES } from "../data/jobsData.js";
import { findCompanyById, findCompanyByUserId, listCompanies } from "../models/companyModel.js";
import { findCategoryById } from "../models/categoryModel.js";
import {
  searchJobs,
  findJobById,
  listJobsByCompany,
  listAllJobs,
  insertJob,
  updateJobById,
  deleteJobById,
} from "../models/jobModel.js";

const pick = (value) =>
  typeof value === "string" && value.trim() ? value.trim() : undefined;

function publicJob(row) {
  const { owner_id, ...job } = row;
  return job;
}

function jobFields(body) {
  const skills = Array.isArray(body.skills)
    ? body.skills
    : typeof body.skills === "string"
      ? body.skills.split(",")
      : [];
  return {
    title: body.title.trim(),
    description: body.description.trim(),
    location: body.location.trim(),
    categoryId: Number(body.categoryId),
    jobType: body.jobType ?? "full_time",
    salaryMin:
      body.salaryMin === undefined || body.salaryMin === null
        ? null
        : Number(body.salaryMin),
    salaryMax:
      body.salaryMax === undefined || body.salaryMax === null
        ? null
        : Number(body.salaryMax),
    skills: skills.map((s) => String(s).trim()).filter(Boolean),
    deadline: body.deadline,
  };
}

async function getOwnedJob(req) {
  const id = parseId(req.params.id);
  const job = await findJobById(id);
  if (!job) {
    throw new AppError("Job not found", 404);
  }
  if (job.owner_id !== req.user.id) {
    throw new AppError("You can only manage your own jobs", 403);
  }
  return job;
}

export async function getJobs(req, res) {
  const type = pick(req.query.type);
  if (type && !JOB_TYPES.includes(type)) {
    throw new AppError(`Type must be one of: ${JOB_TYPES.join(", ")}`, 400);
  }
  const rows = await searchJobs({
    q: pick(req.query.q),
    location: pick(req.query.location),
    category: pick(req.query.category),
    type,
  });
  res.json({ count: rows.length, jobs: rows.map(publicJob) });
}

export async function getAllJobsForAdmin(req, res) {
  const rows = await listAllJobs();
  res.json({ count: rows.length, jobs: rows.map(publicJob) });
}

export async function getCompaniesForAdmin(req, res) {
  const companies = await listCompanies();
  res.json({ count: companies.length, companies });
}

export async function createJobForAdmin(req, res) {
  const error = validateJob(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const companyId = Number(req.body.companyId);
  if (!Number.isInteger(companyId) || companyId < 1) {
    throw new AppError("Choose a company for this job", 400);
  }
  const company = await findCompanyById(companyId);
  if (!company) {
    throw new AppError("Company not found", 400);
  }
  const fields = jobFields(req.body);
  if (!(await findCategoryById(fields.categoryId))) {
    throw new AppError("Category not found", 400);
  }
  const job = await insertJob(company.id, fields);
  res.status(201).json({ message: "Job posted", job: publicJob(job) });
}

export async function getJobById(req, res) {
  const job = await findJobById(parseId(req.params.id));
  if (!job) {
    throw new AppError("Job not found", 404);
  }
  res.json(publicJob(job));
}

export async function getMyJobs(req, res) {
  const company = await findCompanyByUserId(req.user.id);
  if (!company) {
    throw new AppError("Company profile not found", 404);
  }
  const rows = await listJobsByCompany(company.id);
  res.json({ count: rows.length, jobs: rows.map(publicJob) });
}

export async function createJob(req, res) {
  const error = validateJob(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const company = await findCompanyByUserId(req.user.id);
  if (!company) {
    throw new AppError("Company profile not found", 404);
  }
  const fields = jobFields(req.body);
  if (!(await findCategoryById(fields.categoryId))) {
    throw new AppError("Category not found", 400);
  }
  const job = await insertJob(company.id, fields);
  res.status(201).json({ message: "Job posted", job: publicJob(job) });
}

export async function updateJob(req, res) {
  const existing = req.user.role === "admin"
    ? await findJobById(parseId(req.params.id))
    : await getOwnedJob(req);
  if (!existing) {
    throw new AppError("Job not found", 404);
  }
  const error = validateJob(req.body, {
    allowPastDeadline: existing.deadline === req.body?.deadline,
  });
  if (error) {
    throw new AppError(error, 400);
  }
  const fields = jobFields(req.body);
  if (!(await findCategoryById(fields.categoryId))) {
    throw new AppError("Category not found", 400);
  }
  const job = await updateJobById(existing.id, fields);
  res.json({ message: "Job updated", job: publicJob(job) });
}

export async function deleteJob(req, res) {
  if (req.user.role === "admin") {
    const job = await findJobById(parseId(req.params.id));
    if (!job) {
      throw new AppError("Job not found", 404);
    }
    await deleteJobById(job.id);
  } else {
    const job = await getOwnedJob(req);
    await deleteJobById(job.id);
  }
  res.json({ message: "Job deleted" });
}
