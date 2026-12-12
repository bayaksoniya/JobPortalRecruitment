import { Link } from "react-router-dom";
import Container from "../Components/layout/Container";
import Hero from "../Components/landing/Hero";

const stats = [
  ["6", "Open jobs"],
  ["5", "Hiring companies"],
  ["5", "Job categories"],
  ["5", "Registered users"],
];

const categories = ["IT", "Teaching", "Health", "Business", "Design"];

const jobs = [
  { initials: "HT", title: "Frontend Developer", company: "Himalayan Tech · Kathmandu", type: "Full-time", salary: "NPR 60,000–85,000", date: "2026-11-15", category: "IT", tags: ["HTML", "CSS", "JavaScript"] },
  { initials: "EA", title: "Secondary Maths Teacher", company: "Everest Academy · Lalitpur", type: "Full-time", salary: "NPR 35,000–50,000", date: "2026-11-02", category: "Teaching", tags: ["Maths", "Lesson planning"] },
  { initials: "PC", title: "Staff Nurse", company: "Patan Care Clinic · Lalitpur", type: "Shift", salary: "NPR 40,000–55,000", date: "2026-10-28", category: "Health", tags: ["Patient care", "Records"] },
  { initials: "AT", title: "Sales Executive", company: "Annapurna Traders · Pokhara", type: "Full-time", salary: "NPR 30,000–45,000", date: "2026-11-20", category: "Business", tags: ["Negotiation", "Excel"] },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f7fd] pb-8">
      <Hero />
      <Container className="pt-3">
        <section aria-label="Portal statistics" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-lg border border-[#e4ebf5] bg-white px-3 py-2.5 shadow-sm">
              <p className="text-lg font-bold leading-5 text-blue-600">{value}</p>
              <p className="mt-0.5 text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        <section className="mt-3" aria-labelledby="categories-title">
          <h2 id="categories-title" className="text-sm font-bold text-slate-800">Browse by category</h2>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {categories.map((category) => <span key={category} className="rounded-full bg-[#deebfc] px-2.5 py-1 text-[10px] font-medium leading-none text-slate-600">{category}</span>)}
          </div>
        </section>

        <section className="mt-4" aria-labelledby="latest-jobs-title">
          <h2 id="latest-jobs-title" className="text-sm font-bold text-slate-800">Latest jobs</h2>
          <div className="mt-1.5 grid gap-2.5 sm:grid-cols-2">
            {jobs.map((job) => (
              <article key={job.title} className="rounded-lg border border-[#e4ebf5] bg-white px-2.5 py-2 shadow-sm sm:px-3">
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#e0ecfb] text-[9px] font-bold text-slate-700">{job.initials}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-[11px] font-bold leading-4 text-slate-800">{job.title}</h3>
                      <span className="shrink-0 rounded-full bg-[#deebfc] px-2 py-0.5 text-[9px] leading-3 text-slate-600">{job.category}</span>
                    </div>
                    <p className="text-[9px] leading-3 text-slate-500">{job.company} · {job.type}</p>
                    <p className="mt-0.5 text-[9px] font-semibold leading-3 text-slate-700">{job.salary} <span className="font-normal text-slate-500">· Apply by {job.date}</span></p>
                    <div className="mt-1 flex flex-wrap gap-1">{job.tags.map((tag) => <span key={tag} className="rounded-full bg-[#e8f0fb] px-2 py-0.5 text-[8px] leading-3 text-slate-600">{tag}</span>)}</div>
                    <div className="mt-1 flex gap-1.5">
                      <Link to="/login" className="rounded bg-blue-600 px-2.5 py-1 text-[9px] font-semibold leading-3 text-white hover:bg-blue-700">View details</Link>
                      <Link to="/login" className="rounded bg-[#deebfc] px-2.5 py-1 text-[9px] font-semibold leading-3 text-slate-700 hover:bg-blue-100">Save</Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
