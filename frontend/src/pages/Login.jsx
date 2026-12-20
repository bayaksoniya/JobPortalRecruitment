import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Info, LockKeyhole, Mail } from "lucide-react";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { roleHome } from "../utils/roleHome";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitting(true);
    setAlert("");
    try {
      const user = await login({ email: form.email.trim(), password: form.password });
      navigate(location.state?.from || roleHome(user), { replace: true });
    } catch (error) {
      setAlert(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="bg-[#F8FAFC] px-4 py-10 sm:py-12">
    <div className="mx-auto w-full max-w-[388px]">
      <section className="rounded-[20px] border border-gray-200 bg-white px-6 py-7 shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:px-[34px] sm:py-8">
        <div className="mx-auto flex h-[50px] w-[50px] items-center justify-center rounded-full bg-blue-50 text-blue-600"><LockKeyhole aria-hidden="true" size={23} strokeWidth={1.8} /></div>
        <h1 className="mt-3 text-center text-[28px] font-bold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-1 text-center text-sm text-slate-600">Log in to continue to your dashboard.</p>
        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-3.5">
          <Alert>{alert}</Alert>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[13px] font-semibold text-slate-800">Email address</label>
            <div className="relative"><Mail aria-hidden="true" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
            </div>{errors.email && <p id="email-error" role="alert" className="text-xs text-red-600">{errors.email}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-[13px] font-semibold text-slate-800">Password</label>
            <div className="relative"><LockKeyhole aria-hidden="true" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "password-error" : undefined} className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-11 text-sm text-slate-900 outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
              <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute right-3 top-1/2 -translate-y-1/2 rounded text-slate-400 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"><span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>{showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}</button>
            </div>{errors.password && <p id="password-error" role="alert" className="text-xs text-red-600">{errors.password}</p>}
          </div>
          <div className="flex items-center justify-between pt-1 text-[13px]"><label className="flex cursor-pointer items-center gap-2 text-slate-700"><input type="checkbox" className="h-4 w-4 rounded accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500" />Remember me</label><Link to="/forgot-password" className="font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Forgot password?</Link></div>
          <Button type="submit" disabled={submitting} className="mt-0.5 h-[46px] !min-h-0 w-full rounded-lg !text-sm focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">{submitting ? "Logging in..." : <>Log in <ArrowRight aria-hidden="true" size={18} className="ml-2" /></>}</Button>
          <p className="mt-5 text-center text-[13px] text-slate-500">New here? <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">Create an account</Link></p>
        </form>
      </section>
      <div className="mt-6 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 text-xs text-slate-600"><Info aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-blue-600" /><p><strong className="text-[13px] text-blue-700">One login for everyone</strong><br />Your role (job seeker, employer or admin) comes from your account. You land on the right dashboard automatically.</p></div>
    </div>
    <section className="mx-auto mt-12 max-w-[670px]"><p className="text-center text-[13px] font-semibold text-slate-500">After login, the account role decides where you go</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Job seeker", "Seeker dashboard", "bg-blue-50", "text-blue-600"], ["Employer", "Company dashboard", "bg-emerald-50", "text-emerald-700"], ["Admin", "Admin panel", "bg-violet-50", "text-violet-600"]].map(([role, dest, bg, fg]) => <div key={role} className={`rounded-xl ${bg} px-4 py-3`}><h2 className={`text-sm font-bold ${fg}`}>{role}</h2><p className="mt-0.5 text-xs text-slate-600"><ArrowRight aria-hidden="true" size={12} className="mr-1 inline" />{dest}</p></div>)}</div></section>
  </main>;
}


