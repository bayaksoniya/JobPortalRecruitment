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

  if (!name.trim()) errors.name = "Name is required.";

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (phone && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
    errors.phone = "Enter a valid phone number.";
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
