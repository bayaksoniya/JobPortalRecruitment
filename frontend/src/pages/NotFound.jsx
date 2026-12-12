import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden border-t-2 border-slate-200 bg-[#f8fafc] px-5 py-12 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-36 top-0 h-[480px] w-[480px] rounded-full bg-blue-200/60 blur-[110px]" />
        <div className="absolute -bottom-64 right-[-80px] h-[460px] w-[460px] rounded-full bg-purple-200/65 blur-[110px]" />
      </div>

      <section className="relative w-full max-w-2xl">
        <div aria-hidden="true" className="relative mx-auto mb-7 h-64 max-w-[600px] sm:h-[300px]">
          <div className="absolute left-[5%] top-[28%] w-36 rotate-[-9deg] rounded-lg bg-white/80 p-3 opacity-70 shadow-[0_12px_35px_rgba(148,163,184,0.12)] sm:left-[8%] sm:w-40">
            <div className="flex items-center gap-2"><span className="h-9 w-9 rounded-lg bg-indigo-100" /><div className="space-y-2"><span className="block h-2 w-16 rounded-full bg-slate-200" /><span className="block h-2 w-12 rounded-full bg-slate-200" /></div></div>
            <span className="mt-3 block h-2 w-full rounded-full bg-slate-200" /><span className="mt-2 block h-2 w-3/4 rounded-full bg-slate-200" />
          </div>
          <div className="absolute left-1/2 top-[8%] w-40 -translate-x-1/2 rounded-lg bg-white/80 p-3 opacity-70 shadow-[0_12px_35px_rgba(148,163,184,0.12)]">
            <div className="flex items-center gap-2"><span className="h-10 w-10 rounded-lg bg-indigo-100" /><div className="space-y-2"><span className="block h-2 w-16 rounded-full bg-slate-200" /><span className="block h-2 w-12 rounded-full bg-slate-200" /></div></div>
            <span className="mt-3 block h-2 w-full rounded-full bg-slate-200" /><span className="mt-2 block h-2 w-3/4 rounded-full bg-slate-200" />
          </div>
          <div className="absolute right-[5%] top-[30%] w-36 rotate-[8deg] rounded-lg bg-white/80 p-3 opacity-70 shadow-[0_12px_35px_rgba(148,163,184,0.12)] sm:right-[8%] sm:w-40">
            <div className="flex items-center gap-2"><span className="h-9 w-9 rounded-lg bg-indigo-100" /><div className="space-y-2"><span className="block h-2 w-16 rounded-full bg-slate-200" /><span className="block h-2 w-12 rounded-full bg-slate-200" /></div></div>
            <span className="mt-3 block h-2 w-full rounded-full bg-slate-200" /><span className="mt-2 block h-2 w-3/4 rounded-full bg-slate-200" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-[9rem] font-extrabold leading-none tracking-tight text-transparent sm:text-[11rem]">404</span>
            <svg className="absolute left-[58%] top-[18%] h-24 w-24 text-blue-600 sm:left-[59%] sm:top-[17%] sm:h-28 sm:w-28" viewBox="0 0 100 100" fill="none">
              <circle cx="40" cy="40" r="31" fill="#f8fafc" stroke="currentColor" strokeWidth="6" />
              <path d="m63 63 27 27" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-[40px]">Oops! Page Not Found.</h1>
        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          The page you are looking for may have been moved, removed or<br className="hidden sm:block" /> never existed. Try going back home or searching for a job.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/" className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700">
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></svg>
            Back to Home
          </Link>
          <Link to="/#latest-jobs-title" className="inline-flex min-h-[58px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 text-base font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50">
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
            Find Jobs
          </Link>
        </div>
      </section>
    </main>
  );
}
