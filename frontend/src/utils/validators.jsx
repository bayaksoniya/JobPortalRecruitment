export function validateLogin({ email, password, role }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) errors.password = "Password is required.";
  if (!role) errors.role = "Select a role.";

  return errors;
}

export function validateRegister({
  name,
  email,
  phone,
  password,
  confirmPassword,
  role,
  terms,
}) {
  const errors = {};

  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!/^9[78]\d{8}$/.test(phone.trim())) {
    errors.phone = "Enter a valid Nepali mobile number (98XXXXXXXX).";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }
  if (!role) errors.role = "Select an account type.";
  if (!terms) errors.terms = "You must agree before creating an account.";

  return errors;
}
