import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const roleLinks = {
  job_seeker: [["My applications", "/applications/mine"]],
  employer: [["My jobs", "/employer/jobs"], ["Applications", "/employer/applications"]],
  admin: [["Manage jobs", "/admin/jobs"], ["Users", "/admin/users"], ["Categories", "/admin/categories"]],
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate("/login", { replace: true });
  }

  const links = [["Home", "/"], ["Find jobs", "/jobs"], ...(user ? [["Dashboard", "/dashboard"], ...(roleLinks[user.role] ?? [])] : []), ["Terms", "/terms"]];
  return <header className="relative z-20 border-t-2 border-sky-400 bg-[#0b2341] text-white shadow-sm">
    <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-4 px-4">
      <Link to="/" className="flex shrink-0 items-center gap-2 font-bold"><span className="h-4 w-4 rounded bg-[#8fb8ff]" />CareerConnect</Link>
      <nav className="hidden items-center gap-4 text-sm text-slate-200 md:flex">{links.map(([label, path]) => <Link key={path} to={path} className="hover:text-white">{label}</Link>)}</nav>
      <div className="hidden items-center gap-3 md:flex">{user ? <><span className="max-w-36 truncate text-sm text-slate-300">{user.name}</span><button type="button" onClick={handleLogout} className="rounded border border-slate-600 px-3 py-1.5 text-sm hover:bg-slate-700">Log out</button></> : <><Link to="/login" className="text-sm hover:text-white">Log in</Link><Link to="/register" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-semibold hover:bg-blue-700">Register</Link></>}</div>
      <button type="button" className="rounded px-3 py-2 text-sm md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
    </div>
    {open && <nav className="flex flex-col border-t border-slate-700 px-4 py-2 md:hidden">{links.map(([label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)} className="rounded px-2 py-2 text-sm hover:bg-slate-800">{label}</Link>)}{user ? <button type="button" onClick={handleLogout} className="rounded px-2 py-2 text-left text-sm hover:bg-slate-800">Log out</button> : <><Link to="/login" onClick={() => setOpen(false)} className="rounded px-2 py-2 text-sm">Log in</Link><Link to="/register" onClick={() => setOpen(false)} className="rounded px-2 py-2 text-sm">Register</Link></>}</nav>}
  </header>;
}
