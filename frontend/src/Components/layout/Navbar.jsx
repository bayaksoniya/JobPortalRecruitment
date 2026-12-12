import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="relative z-20 h-11 border-t-2 border-sky-400 bg-[#0b2341] text-white shadow-sm">
      <div className="mx-auto flex h-full w-full max-w-[800px] items-center justify-between px-2">
        <div className="flex items-center gap-5">
          <Link to="/" className="flex items-center gap-1.5 text-[13px] font-bold tracking-tight">
            <span className="h-4 w-4 rounded-[4px] bg-[#8fb8ff]" />CareerConnect
          </Link>
          <nav className="hidden items-center gap-5 text-[10px] text-slate-300 sm:flex">
            <Link to="/" className="rounded-md bg-[#18395f] px-2.5 py-1 hover:text-white">Home</Link>
            <a href="/#latest-jobs-title" className="hover:text-white">Find jobs</a>
            {user ? (
              <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="hover:text-white">Log in</Link>
                <Link to="/register" className="hover:text-white">Register</Link>
              </>
            )}
            <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          </nav>
        </div>
        {user ? (
          <button type="button" onClick={handleLogout} className="hidden rounded-md border border-[#24476e] bg-[#122f54] px-3 py-1 text-[10px] text-slate-200 hover:bg-[#18395f] sm:block">{user.name} · Log out</button>
        ) : (
          <Link to="/login" className="hidden rounded-md border border-[#24476e] bg-[#122f54] px-3 py-1 text-[10px] text-slate-200 hover:bg-[#18395f] sm:block">Guest</Link>
        )}
        <button type="button" className="rounded px-2 py-1 text-[10px] text-slate-200 sm:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && <div className="absolute inset-x-0 top-full border-t border-slate-700 bg-[#0b2341] sm:hidden"><div className="mx-auto flex w-full max-w-[800px] flex-col gap-1 px-2 py-2 text-xs">
        <Link to="/" onClick={() => setOpen(false)} className="rounded bg-[#18395f] px-2 py-2">Home</Link>
        <a href="/#latest-jobs-title" onClick={() => setOpen(false)} className="rounded px-2 py-2">Find jobs</a>
        {user ? (
          <>
            <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded px-2 py-2">Dashboard</Link>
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
