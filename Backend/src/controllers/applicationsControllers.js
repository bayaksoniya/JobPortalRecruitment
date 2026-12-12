import { AppError } from "../utils/AppError.js";
import {
  parseId,
  validateApplication,
  validateApplicationStatus,
} from "../utils/validator.js";
import { APPLICATION_STATUSES } from "../data/jobsData.js";
import { findJobById } from "../models/jobModel.js";
import {
  findApplication,
  createApplication,
  listApplicationsByUser,
  listApplicationsForEmployer,
  findApplicationForEmployer,
  updateApplicationStatus,
} from "../models/applicationModel.js";

export async function applyToJob(req, res) {
  const jobId = parseId(req.params.id);
  const error = validateApplication(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const job = await findJobById(jobId);
  if (!job) {
    throw new AppError("Job not found", 404);
  }
  if (!job.is_open) {
    throw new AppError("The deadline for this job has passed", 400);
  }
  if (await findApplication(jobId, req.user.id)) {
    throw new AppError("You have already applied for this job", 409);
  }
  const application = await createApplication(
    jobId,
    req.user.id,
    req.body.resume.trim(),
    req.body.message?.trim() || null,
  );
  res.status(201).json({ message: "Application submitted", application });
}

export async function getMyApplications(req, res) {
  const applications = await listApplicationsByUser(req.user.id);
  res.json({ count: applications.length, applications });
}

export async function getEmployerApplications(req, res) {
  const status =
    typeof req.query.status === "string" ? req.query.status : undefined;
  if (status && !APPLICATION_STATUSES.includes(status)) {
    throw new AppError(
      `Status must be one of: ${APPLICATION_STATUSES.join(", ")}`,
      400,
    );
  }
  const applications = await listApplicationsForEmployer(req.user.id, status);
  res.json({ count: applications.length, applications });
}

export async function changeApplicationStatus(req, res) {
  const id = parseId(req.params.id);
  const status = req.body?.status;
  const error = validateApplicationStatus(status);
  if (error) {
    throw new AppError(error, 400);
  }
  if (!(await findApplicationForEmployer(id, req.user.id))) {
    throw new AppError("Application not found", 404);
  }
  const application = await updateApplicationStatus(id, status);
  res.json({ message: "Application status updated", application });
}
