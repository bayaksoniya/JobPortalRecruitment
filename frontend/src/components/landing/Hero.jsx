import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../layout/Container";

export default function Hero() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  function search(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    navigate(`/jobs${params.size ? `?${params}` : ""}`);
  }

  return (
    <>
      <Container className="pt-3">
        <section className="rounded-xl bg-[#0d2747] px-5 py-5 text-white sm:px-6 sm:py-5">
          <h1 className="max-w-xl text-xl font-extrabold leading-[1.15] tracking-tight sm:text-[22px]">Find the job that fits.<br />Hire the person who fits.</h1>
          <p className="mt-1 text-[10px] text-slate-300">Search openings across Nepal, apply with your resume, and track every application in one place.</p>
          <form onSubmit={search} className="mt-3 flex flex-wrap items-center gap-1 rounded-lg bg-white p-1 sm:flex-nowrap">
            <input aria-label="Job title or keyword" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Job title or keyword" className="min-w-28 flex-1 rounded px-3 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400" />
            <input aria-label="Location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Location" className="min-w-20 flex-1 rounded px-3 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400" />
            <button type="submit" className="rounded bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Search jobs</button>
          </form>
        </section>
      </Container>
    </>
  );
}
