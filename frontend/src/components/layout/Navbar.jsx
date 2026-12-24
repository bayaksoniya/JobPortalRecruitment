import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Menu, X } from "lucide-react";

const roleLinks = {
  job_seeker: [["My applications", "/applications/mine"]],
  employer: [["My jobs", "/employer/jobs"], ["Applications", "/employer/applications"]],
  admin: [["Manage jobs", "/admin/jobs"], ["Users", "/admin/users"], ["Categories", "/admin/categories"]],
};
const API_ROOT = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isHome = useLocation().pathname === "/";
  const isLogin = useLocation().pathname === "/login";
  const isLight = isHome || isLogin;

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className={`relative z-20 h-16 border-b shadow-sm ${isLight ? "border-slate-200 bg-white text-slate-900" : "border-t-2 border-sky-400 bg-[#0b2341] text-white"}`}>
      <div className={`mx-auto flex h-full w-full items-center px-4 sm:px-6 ${isLight ? "max-w-[1080px] sm:grid sm:grid-cols-[1fr_auto_1fr]" : "max-w-[1200px]"}`}>
        <div className={isLight ? "contents" : "flex min-w-0 items-center gap-5"}>
          <Link to="/" className={`flex items-center gap-2 justify-self-start font-bold tracking-tight ${isLogin ? "text-xl" : "text-[13px]"}`}>
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs text-white ${isLight ? "bg-blue-600" : "bg-[#8fb8ff]"}`}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M9 6V4h6v2M8 10v7m4-7v7m4-7v7"/></svg></span><span>Career<span className={isLight ? "text-blue-600" : ""}>Connect</span></span>
          </Link>
          <nav className={`hidden items-center text-xs sm:flex ${isLight ? "gap-8 text-slate-600" : "gap-2 whitespace-nowrap text-slate-300 lg:gap-4"}`}>
            <Link to="/" className={isLight ? "px-1 py-2 hover:text-blue-600" : "rounded-md bg-[#18395f] px-3 py-2 hover:text-white"}>Home</Link>
            <a href="/#latest-jobs-title" className={isLight ? "hover:text-blue-600" : "rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white"}>Find jobs</a>
            {isLight && <><a href="/#categories-title" className="hover:text-blue-600">Companies</a><a href="/#how-it-works" className="hover:text-blue-600">About</a></>}
            {!isLight && user ? (
              <><Link to="/dashboard" className="rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white">Dashboard</Link>{(roleLinks[user.role] ?? []).map(([label, path]) => <Link key={path} to={path} className="rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white">{label}</Link>)}</>
            ) : !isLight ? (
              <>
                <Link to="/login" className="rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white">Log in</Link>
                <Link to="/register" className="rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white">Register</Link>
              </>
            ) : null}
            {!isLight && <Link to="/terms" className="rounded-md px-3 py-2 hover:bg-[#18395f] hover:text-white">Terms &amp; Conditions</Link>}
          </nav>
        </div>
        <div className={`flex items-center ${isLight ? "ml-auto gap-2.5 sm:ml-0 sm:justify-self-end" : "ml-auto"}`}>
          {user && !isLogin ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/profile" aria-label={`Open ${user.name}'s profile`} className="flex max-w-44 items-center gap-2 rounded-full py-1 pl-1 pr-3 hover:bg-white/5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#d3f7f1] text-base font-semibold text-[#147c73]">
                  {user.profile_picture ? <img src={`${API_ROOT}${user.profile_picture}`} alt="" className="h-full w-full object-cover" /> : user.name?.trim().charAt(0).toUpperCase()}
                </span>
                <span className="truncate text-sm text-slate-200">{user.name}</span>
              </Link>
              <button type="button" onClick={handleLogout} className="whitespace-nowrap rounded-md border border-[#24476e] bg-[#122f54] px-3 py-2 text-xs text-slate-200 hover:bg-[#18395f]">Log out</button>
            </div>
          ) : (
            <Link to="/login" className={`${isLogin ? "px-4" : "hidden px-4 sm:block"} rounded-lg py-2 text-sm font-semibold ${isLight ? "bg-blue-50 text-blue-600 hover:bg-blue-100" : "border border-[#24476e] bg-[#122f54] text-slate-200 hover:bg-[#18395f]"}`}>Log in</Link>
          )}
          {!user && isLight && <Link to="/register" className="hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:block">Sign up</Link>}
        </div>
        <button type="button" className={`rounded p-2 sm:hidden ${isLight ? "text-slate-700" : "text-slate-200"}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-controls="mobile-navigation">
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      {open && <div id="mobile-navigation" className={`absolute inset-x-0 top-full border-t sm:hidden ${isLight ? "border-slate-200 bg-white text-slate-700" : "border-slate-700 bg-[#0b2341]"}`}><div className="mx-auto flex w-full max-w-[1080px] flex-col gap-1 px-4 py-2 text-sm">
        <Link to="/" onClick={() => setOpen(false)} className="rounded bg-[#18395f] px-2 py-2">Home</Link>
        <a href="/#latest-jobs-title" onClick={() => setOpen(false)} className="rounded px-2 py-2">Find jobs</a>
        {isLight && <><a href="/#categories-title" onClick={() => setOpen(false)} className="rounded px-2 py-2">Companies</a><a href="/#how-it-works" onClick={() => setOpen(false)} className="rounded px-2 py-2">About</a></>}
        {user ? (
          <>
            <Link to="/profile" onClick={() => setOpen(false)} aria-label={`Open ${user.name}'s profile`} className="mb-1 flex items-center gap-3 rounded-lg border border-white/10 px-2 py-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#d3f7f1] text-base font-semibold text-[#147c73]">
                {user.profile_picture ? <img src={`${API_ROOT}${user.profile_picture}`} alt="" className="h-full w-full object-cover" /> : user.name?.trim().charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0 truncate font-medium">{user.name}</span>
            </Link>
            <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded px-2 py-2">Dashboard</Link>{(roleLinks[user.role] ?? []).map(([label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)} className="rounded px-2 py-2">{label}</Link>)}
            <button type="button" onClick={handleLogout} className="rounded px-2 py-2 text-left">Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setOpen(false)} className="rounded px-2 py-2">Log in</Link>
            <Link to="/register" onClick={() => setOpen(false)} className="rounded px-2 py-2">Register</Link>
          </>
        )}
        <Link to="/terms" onClick={() => setOpen(false)} className="rounded px-2 py-2">Terms &amp; Conditions</Link>
      </div></div>}
    </header>
  );
}
