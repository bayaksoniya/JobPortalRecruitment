const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^9[78]\d{8}$/;
const SIGNUP_ROLES = ["job_seeker", "employer", "admin"];
const LOGIN_ROLES = [...SIGNUP_ROLES, "admin"];

export function validateLogin({ email = "", password = "", role } = {}) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8 || password.length > 72) {
    errors.password = "Password must be 8 to 72 characters.";
  }
  if (role !== undefined && !LOGIN_ROLES.includes(role)) {
    errors.role = "Select a valid account type.";
  }

  return errors;
}

export function validateRegister({
  name,
  email,
  phone,
  password,
  confirmPassword,
  role,
  profilePicture,
  terms,
} = {}) {
  const errors = {};

  if (typeof name !== "string" || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.trim().length > 100) {
    errors.name = "Name must be at most 100 characters.";
  }

  if (typeof email !== "string" || !email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
    errors.phone = "Enter a valid Nepali mobile number (98XXXXXXXX).";
  }

  if (typeof password !== "string" || password.length < 8 || password.length > 72) {
    errors.password = "Password must be 8 to 72 characters.";
  }
  if (typeof confirmPassword !== "string" || confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }
  if (!SIGNUP_ROLES.includes(role)) errors.role = "Select a valid account type.";
  if (role !== "admin" && !profilePicture) errors.profilePicture = "A profile picture is required.";
  if (profilePicture && !["image/jpeg", "image/png", "image/webp"].includes(profilePicture.type)) errors.profilePicture = "Choose a JPG, PNG or WEBP image.";
  if (profilePicture && profilePicture.size > 5 * 1024 * 1024) errors.profilePicture = "Image must be 5 MB or smaller.";
  if (terms !== true) errors.terms = "You must agree before creating an account.";

  return errors;
}
