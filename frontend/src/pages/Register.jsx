import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../Components/Auth/AuthCard";
import Input from "../Components/ui/Input";
import PasswordInput from "../Components/ui/Passwordinput";
import Button from "../Components/ui/Button";
import { useAuth, roleHome } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { validateRegister } from "../utils/validators";

export default function Register() {
  const { login } = useAuth();
  const { users, addUser } = useData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "seeker",
    terms: false,
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const exists = users.some(
      (user) => user.email.toLowerCase() === form.email.trim().toLowerCase()
    );
    if (exists) {
      setErrors({ email: "An account with this email already exists." });
      return;
    }

    const created = addUser({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,
      role: form.role,
    });
    const { password, ...safeUser } = created;
    login(safeUser);
    navigate(roleHome(safeUser.role), { replace: true });
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join CareerConnect in under a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-700">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          id="name"
          name="name"
          label="Full name or company name"
          placeholder="e.g. Soniya Bayak"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          id="phone"
          name="phone"
          type="tel"
          label="Phone"
          placeholder="98XXXXXXXX"
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Repeat password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <Input
          as="select"
          id="role"
          name="role"
          label="I am a"
          value={form.role}
          onChange={handleChange}
          error={errors.role}
        >
          <option value="seeker">Job seeker</option>
          <option value="employer">Employer</option>
        </Input>
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="h-4 w-4 accent-brand-600"
            />
            I agree to the terms and privacy policy
          </label>
          {errors.terms && (
            <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
          )}
        </div>
        <Button
          type="submit"
          className="mt-1 w-full bg-blue-600 text-white hover:bg-blue-700"
        >
          Register
        </Button>
      </form>
    </AuthCard>
  );
}
