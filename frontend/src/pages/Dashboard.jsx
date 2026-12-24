import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAdminStats } from "../api/admin";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";

const ROLE_LABELS = { job_seeker: "Job seeker", employer: "Employer", admin: "Admin" };
const roleLinks = {
  job_seeker: [["Find jobs", "/jobs"], ["My applications", "/applications/mine"], ["My profile", "/profile"]],
  employer: [["My job listings", "/employer/jobs"], ["Applications", "/employer/applications"], ["My profile", "/profile"]],
  admin: [["Manage jobs", "/admin/jobs"], ["Manage users", "/admin/users"], ["Manage categories", "/admin/categories"], ["My profile", "/profile"]],
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loadingStats, setLoadingStats] = useState(user.role === "admin");

  useEffect(() => {
    if (user.role !== "admin") return undefined;
    let active = true;
    getAdminStats().then((data) => active && setStats(data)).catch((requestError) => active && setError(requestError.message)).finally(() => active && setLoadingStats(false));
    return () => { active = false; };
  }, [user.role]);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const details = [["Name", user.name], ["Role", ROLE_LABELS[user.role] ?? user.role], ["Member since", user.created_at ? new Date(user.created_at).toLocaleDateString() : "—"], ["Email", user.email]];
  return <Container className="py-8"><div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Dashboard</h1><p className="mt-1 text-slate-600">Welcome back, {user.name}.</p></div><Button variant="outline" onClick={handleLogout}>Log out</Button></div>
    <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{details.map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 break-words font-semibold text-slate-900">{value}</p></div>)}</section>
    <section className="mt-7"><h2 className="text-lg font-bold">Quick links</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">{(roleLinks[user.role] ?? []).map(([label, path]) => <Link key={path} to={path} className="rounded-xl border border-slate-200 bg-white p-5 font-semibold text-blue-800 hover:border-blue-300">{label} →</Link>)}</div></section>
    {user.role === "admin" && <section className="mt-7"><h2 className="text-lg font-bold">Platform statistics</h2><Alert>{error}</Alert>{loadingStats ? <p className="py-5 text-slate-500">Loading statistics…</p> : stats && <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{Object.entries({ Users: stats.users, Jobs: stats.jobs, Categories: stats.categories, Applications: stats.applications, "Flagged accounts": stats.flagged_accounts }).map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xl font-bold text-blue-700">{value}</p><p className="text-sm text-slate-500">{label}</p></div>)}</div>}</section>}
  </Container>;
}
