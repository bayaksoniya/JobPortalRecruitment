import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { roleHome } from "../utils/roleHome";
import Alert from "../components/ui/Alert";
import { validateRegister } from "../utils/validators";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "job_seeker",
    terms: false,
    profilePicture: null,
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked, files } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : type === "file" ? files?.[0] ?? null : value });
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setAlert("");
    try {
      const payload = new FormData();
      for (const [key, value] of Object.entries(form)) {
        if (key !== "profilePicture" && value !== null) payload.append(key, value);
      }
      if (form.profilePicture) payload.append("profilePicture", form.profilePicture);
      await register(payload);
      navigate(roleHome(), { replace: true });
    } catch (error) {
      setAlert(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join CareerConnect in under a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-blue-700">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{alert}</Alert>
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
          <option value="job_seeker">Job seeker</option>
          <option value="employer">Employer</option>
          <option value="admin">Admin</option>
        </Input>
        <Input
          id="profilePicture"
          name="profilePicture"
          type="file"
          label={`Profile picture${form.role === "admin" ? " (optional)" : " (required)"}`}
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          error={errors.profilePicture}
        />
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="h-4 w-4 accent-blue-600"
            />
            I agree to the terms and privacy policy
          </label>
          {errors.terms && (
            <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
          )}
        </div>
        <Button
          type="submit"
          disabled={submitting}
          className="mt-1 w-full bg-blue-600 text-white hover:bg-blue-700"
        >
          {submitting ? "Creating account..." : "Register"}
        </Button>
      </form>
    </AuthCard>
  );
}
