import Container from "./Container";
import { Link, useLocation } from "react-router-dom";

const year = new Date().getFullYear();

export default function Footer() {
  const isHome = useLocation().pathname === "/";
  const isLogin = useLocation().pathname === "/login";
  if (isHome) return null;
  if (isLogin) return <footer className="bg-[#101a2b] py-8 text-slate-300"><Container><div className="grid gap-7 sm:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><Link to="/" className="flex items-center gap-2 text-xl font-bold text-white"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-sm text-blue-600">▣</span>Career<span className="text-blue-300">Connect</span></Link><p className="mt-3 max-w-xs text-xs leading-5 text-slate-400">Connecting job seekers and employers across Nepal, with one place for jobs, applications and answers.</p></div>{[["For job seekers", "Browse jobs", "Create profile", "Saved jobs", "Track applications"], ["For employers", "Post a job", "Manage applicants", "Company profile", "Interview scheduling"], ["Company", "About us", "Contact", "Privacy policy", "Terms of use"]].map(([title, ...items]) => <div key={title}><h2 className="text-sm font-bold text-white">{title}</h2><div className="mt-3 grid gap-2 text-xs text-slate-400">{items.map(item => <Link key={item} to={item === "Terms of use" ? "/terms" : "/"} className="hover:text-white">{item}</Link>)}</div></div>)}</div><div className="mt-6 flex flex-col gap-3 border-t border-slate-700 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"><span>© {year} CareerConnect. All rights reserved.</span><div className="flex items-center gap-2"><a href="#facebook" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-white hover:bg-slate-700">f</a><a href="#twitter" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-white hover:bg-slate-700">♥</a><a href="#linkedin" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white hover:bg-slate-700">in</a><a href="#instagram" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm text-white hover:bg-slate-700">◎</a></div></div></Container></footer>;
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 py-6">
      <Container
        className="flex flex-col items-center gap-2 text-center text-sm
text-slate-600 sm:flex-row sm:justify-between sm:text-left"
      >
        <p>CareerConnect, a Job Portal and Recruitment Management System</p>
        <div className="flex items-center gap-3">
          <Link to="/terms" className="hover:text-blue-700">Terms and Conditions</Link>
          <p>&copy; {year} All rights reserved</p>
        </div>
      </Container>
    </footer>
  );
}
