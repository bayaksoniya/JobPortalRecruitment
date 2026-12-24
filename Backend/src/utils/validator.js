import { AppError } from "./AppError.js";
import {
  JOB_TYPES,
  APPLICATION_STATUSES,
  USER_STATUSES,
} from "../data/jobsData.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^9[78]\d{8}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const SIGNUP_ROLES = ["job_seeker", "employer", "admin"];
const LOGIN_ROLES = ["job_seeker", "employer", "admin"];

export function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid id", 400);
  }
  return id;
}

export function validateRegister(body) {
  const {
    name,
    email,
    phone,
    password,
    confirmPassword,
    role,
    terms,
  } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email, phone and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (name.trim().length > 100) {
    return "Name must be at most 100 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (!PHONE_REGEX.test(phone.trim())) {
    return "Phone must be a valid Nepali mobile number (98XXXXXXXX)";
  }
  if (password.length < 8 || password.length > 72) {
    return "Password must be 8 to 72 characters";
  }
  if (typeof confirmPassword !== "string" || confirmPassword !== password) {
    return "Passwords do not match";
  }
  if (terms !== true && terms !== "true") {
    return "You must accept the terms to create an account";
  }
  if (!SIGNUP_ROLES.includes(role)) {
    return "Role must be job_seeker, employer or admin";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password, role } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8 || password.length > 72) {
    return "Password must be 8 to 72 characters";
  }
  if (role !== undefined && !LOGIN_ROLES.includes(role)) {
    return "Role is not valid";
  }
  return null;
}

export function validateCategory(body) {
  const { name, description } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Category name must be at least 2 characters";
  }
  if (name.trim().length > 50) {
    return "Category name must be at most 50 characters";
  }
  if (description !== undefined && typeof description !== "string") {
    return "Description must be text";
  }
  return null;
}

function toNullableNumber(value) {
  return value === undefined || value === null ? null : Number(value);
}

export function validateJob(body, { allowPastDeadline = false } = {}) {
  const {
    title,
    description,
    location,
    categoryId,
    jobType = "full_time",
    salaryMin,
    salaryMax,
    skills,
    deadline,
  } = body ?? {};
  if (typeof title !== "string" || title.trim().length < 3) {
    return "Title must be at least 3 characters";
  }
  if (typeof description !== "string" || description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  if (typeof location !== "string" || !location.trim()) {
    return "Location is required";
  }
  if (!Number.isInteger(Number(categoryId)) || Number(categoryId) < 1) {
    return "A valid categoryId is required";
  }
  if (!JOB_TYPES.includes(jobType)) {
    return `Job type must be one of: ${JOB_TYPES.join(", ")}`;
  }
  const min = toNullableNumber(salaryMin);
  const max = toNullableNumber(salaryMax);
  if (min !== null && (!Number.isInteger(min) || min < 0)) {
    return "Minimum salary must be a non-negative whole number";
  }
  if (max !== null && (!Number.isInteger(max) || max < 0)) {
    return "Maximum salary must be a non-negative whole number";
  }
  if (min !== null && max !== null && min > max) {
    return "Minimum salary cannot be greater than maximum salary";
  }
  if (
    skills !== undefined &&
    !Array.isArray(skills) &&
    typeof skills !== "string"
  ) {
    return "Skills must be a list or comma-separated text";
  }
  if (
    typeof deadline !== "string" ||
    !DATE_REGEX.test(deadline) ||
    Number.isNaN(Date.parse(deadline))
  ) {
    return "Deadline must be a date in YYYY-MM-DD format";
  }
  if (!allowPastDeadline && deadline < new Date().toISOString().slice(0, 10)) {
    return "Deadline cannot be in the past";
  }
  return null;
}

export function validateApplication(body) {
  const { resume, message } = body ?? {};
  if (typeof resume !== "string" || !resume.trim()) {
    return "Resume link or file name is required";
  }
  if (resume.trim().length > 500) {
    return "Resume must be at most 500 characters";
  }
  if (message !== undefined && typeof message !== "string") {
    return "Cover note must be text";
  }
  if (typeof message === "string" && message.length > 1000) {
    return "Cover note must be at most 1000 characters";
  }
  return null;
}

export function validateApplicationStatus(status) {
  if (!APPLICATION_STATUSES.includes(status)) {
    return `Status must be one of: ${APPLICATION_STATUSES.join(", ")}`;
  }
  return null;
}

export function validateUserStatus(status) {
  if (!USER_STATUSES.includes(status)) {
    return `Status must be one of: ${USER_STATUSES.join(", ")}`;
  }
  return null;
}
