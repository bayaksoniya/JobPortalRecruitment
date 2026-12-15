import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs } from "../api/jobs";
import { getCategories } from "../api/categories";
import Container from "../components/layout/Container";
import JobCard from "../components/jobs/JobCard";
import Alert from "../components/ui/Alert";
import Hero from "../components/landing/Hero";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getJobs(), getCategories()])
      .then(([jobData, categoryData]) => {
        if (!active) return;
        setJobs(jobData.jobs ?? []);
        setCategories(categoryData.categories ?? []);
      })
      .catch((requestError) => active && setError(requestError.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const companies = new Set(jobs.map((job) => job.company_name)).size;
  const stats = [[jobs.length, "Open jobs"], [companies, "Hiring companies"], [categories.length, "Categories"]];

  return (
    <main className="min-h-screen bg-slate-50 pb-12">
      <Hero />
      <Container className="pt-8">
        <section aria-label="Portal statistics" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map(([value, label]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-2xl font-bold text-blue-700">{value}</p><p className="text-sm text-slate-500">{label}</p></div>)}
        </section>
        <section className="mt-8" aria-labelledby="categories-title">
          <div className="flex items-center justify-between"><h2 id="categories-title" className="text-lg font-bold">Browse by category</h2><Link to="/jobs" className="text-sm font-semibold text-blue-700">All jobs</Link></div>
          <div className="mt-3 flex flex-wrap gap-2">{categories.map((category) => <Link key={category.id} to={`/jobs?category=${encodeURIComponent(category.name)}`} className="rounded-full bg-blue-100 px-4 py-2 text-sm text-blue-800 hover:bg-blue-200">{category.name}</Link>)}</div>
        </section>
        <section className="mt-9" aria-labelledby="latest-jobs-title">
          <div className="mb-4 flex items-center justify-between"><h2 id="latest-jobs-title" className="text-lg font-bold">Latest jobs</h2><Link to="/jobs" className="text-sm font-semibold text-blue-700">Search all jobs →</Link></div>
          {error && <Alert>{error}</Alert>}
          {loading ? <p className="py-8 text-center text-slate-500">Loading jobs…</p> : !error && jobs.length === 0 ? <p className="rounded-lg bg-white p-6 text-center text-slate-500">No jobs are available yet.</p> : <div className="grid gap-4 md:grid-cols-2">{jobs.slice(0, 4).map((job) => <JobCard key={job.id} job={job} />)}</div>}
        </section>
      </Container>
    </main>
  );
}
