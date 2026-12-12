import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../Components/Auth/AuthCard";
import Input from "../Components/ui/Input";
import PasswordInput from "../Components/ui/Passwordinput";
import Button from "../Components/ui/Button";
import Alert from "../Components/ui/Alert";
import { useAuth, roleHome } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const { users } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "", role: "seeker" });
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ type: "error", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const match = users.find(
      (user) =>
        user.email.toLowerCase() === form.email.trim().toLowerCase() &&
        user.password === form.password &&
        user.role === form.role
    );

    if (!match) {
      setAlert({ type: "error", message: "Invalid email, password or role." });
      return;
    }
    if (match.status === "Flagged") {
      setAlert({
        type: "error",
        message: "This account is flagged. Please contact the admin.",
      });
      return;
    }

    const { password, ...safeUser } = match;
    login(safeUser, remember);
    navigate(location.state?.from || roleHome(safeUser.role), { replace: true });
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
          <Link to="/register" className="font-semibold text-brand-700">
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
          <option value="seeker">Job seeker</option>
          <option value="employer">Employer</option>
          <option value="admin">Admin</option>
        </Input>
        <div className="flex items-center justify-between text-[11px]">
          <label className="flex items-center gap-1.5 text-slate-600">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
              className="h-3.5 w-3.5 accent-blue-600"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold text-blue-600">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="!min-h-0 !h-8 !rounded-md !text-[11px] w-full bg-blue-600 hover:bg-blue-700">
          Log in
        </Button>
      </form>
    </AuthCard>
  );
}
