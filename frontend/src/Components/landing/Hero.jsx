import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../layout/Container";

export default function Hero() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");

  function search(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set("q", keyword);
    if (location) params.set("location", location);
    if (category) params.set("category", category);
    document.getElementById("latest-jobs-title")?.scrollIntoView({ behavior: "smooth" });
    if (params.size) navigate(`/?${params.toString()}#latest-jobs-title`);
  }

  return <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#edf5ff] to-white">
    <div className="pointer-events-none absolute -left-12 top-36 -z-10 h-44 w-44 rounded-full bg-emerald-100/70" />
    <div className="pointer-events-none absolute -right-16 -top-14 -z-10 h-52 w-52 rounded-full bg-blue-100/60" />
    <Container className="py-10 text-center sm:py-12">
      <span className="inline-flex rounded-full border border-blue-100 bg-white px-3 py-1 text-[10px] font-semibold text-blue-600">✦ 6 new jobs posted this week</span>
      <h1 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-4xl">Find the job that fits.<br /><span className="text-blue-600">Hire the person who fits.</span></h1>
      <p className="mt-2 text-xs text-slate-600">Nepal’s job portal for seekers and employers — search, apply and track in one place.</p>
      <form onSubmit={search} className="mx-auto mt-5 grid max-w-4xl gap-1 rounded-xl border border-slate-100 bg-white p-2 text-left shadow-lg shadow-blue-100/60 sm:grid-cols-[1.2fr_.9fr_.9fr_auto]">
        <input aria-label="Job title or keyword" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="⌕  Job title or keyword" className="min-w-0 border-b border-slate-100 px-3 py-3 text-xs outline-none placeholder:text-slate-400 sm:border-b-0 sm:border-r" />
        <input aria-label="Location" value={location} onChange={e => setLocation(e.target.value)} placeholder="⌖  Location" className="min-w-0 border-b border-slate-100 px-3 py-3 text-xs outline-none placeholder:text-slate-400 sm:border-b-0 sm:border-r" />
        <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)} className="min-w-0 border-b border-slate-100 bg-white px-3 py-3 text-xs text-slate-500 outline-none sm:border-b-0 sm:border-r"><option value="">◇  All categories</option>{["IT", "Teaching", "Health", "Business", "Design"].map(c => <option key={c}>{c}</option>)}</select>
        <button className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700">⌕ Search jobs</button>
      </form>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[9px] text-slate-400">Popular: {['Frontend', 'Teacher', 'Nurse', 'Remote', 'Kathmandu'].map(t => <button key={t} onClick={() => setKeyword(t)} className="rounded-full border border-slate-200 bg-white px-2 py-1 text-slate-600 hover:border-blue-300">{t}</button>)}</div>
    </Container>
  </section>;
}
