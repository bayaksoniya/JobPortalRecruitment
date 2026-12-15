import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { roleHome } from "../utils/roleHome";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "", role: "job_seeker" });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "error", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((current) => ({ ...current, [e.target.name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setAlert({ type: "error", message: "" });
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
        role: form.role,
      });
      navigate(location.state?.from || roleHome(), { replace: true });
    } catch (error) {
      setAlert({ type: "error", message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Log in"
      subtitle="Enter your details to continue."
      welcomeTitle="Welcome back"
      welcomeText="Search openings, apply with your resume and track every application in one place."
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-blue-700">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5">
        <Alert type={alert.type}>{alert.message}</Alert>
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
          compact
        />
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          showToggle={false}
          compact
        />
        <Input
          as="select"
          id="role"
          name="role"
          label="Log in as"
          value={form.role}
          onChange={handleChange}
          error={errors.role}
          compact
        >
          <option value="job_seeker">Job seeker</option>
          <option value="employer">Employer</option>
          <option value="admin">Admin</option>
        </Input>
        <div className="text-right text-[11px]">
          <Link to="/forgot-password" className="font-semibold text-blue-600">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" disabled={submitting} className="!min-h-0 !h-8 !rounded-md !text-[11px] w-full bg-blue-600 hover:bg-blue-700">
          {submitting ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </AuthCard>
  );
}
