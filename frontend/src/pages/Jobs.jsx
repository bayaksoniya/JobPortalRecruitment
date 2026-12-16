import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getJobs } from "../api/jobs";
import { getCategories } from "../api/categories";
import useDebounce from "../hooks/useDebounce";
import Container from "../components/layout/Container";
import JobCard from "../components/jobs/JobCard";
import Alert from "../components/ui/Alert";

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [categories, setCategories] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const debouncedKeyword = useDebounce(keyword, 300);
  const debouncedLocation = useDebounce(location, 300);
  const debouncedCategory = useDebounce(category, 300);

  useEffect(() => {
    let active = true;
    getCategories().then((data) => active && setCategories(data.categories ?? [])).catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const params = {};
    if (debouncedKeyword.trim()) params.q = debouncedKeyword.trim();
    if (debouncedLocation.trim()) params.location = debouncedLocation.trim();
    if (debouncedCategory) params.category = debouncedCategory;
    setSearchParams(params, { replace: true });
    let active = true;
    Promise.resolve()
      .then(() => {
        if (active) setLoading(true);
        return getJobs(params);
      })
      .then((data) => {
        if (!active) return;
        setError("");
        setJobs(data.jobs ?? []);
      })
      .catch((requestError) => active && setError(requestError.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [debouncedKeyword, debouncedLocation, debouncedCategory, setSearchParams]);

  return (
    <Container className="py-8">
      <h1 className="text-2xl font-bold text-slate-900">Find jobs</h1>
      <p className="mt-1 text-slate-600">Search open opportunities by keyword, location, and category.</p>
      <div className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input aria-label="Keyword" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Job title or keyword" className="rounded-lg border border-slate-300 px-3 py-2" />
        <input aria-label="Location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Location" className="rounded-lg border border-slate-300 px-3 py-2" />
        <select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border border-slate-300 px-3 py-2">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
        </select>
      </div>
      <div className="mt-6" aria-live="polite">
        {error && <Alert>{error}</Alert>}
        {loading ? <p className="py-10 text-center text-slate-500">Loading jobs…</p> : !error && jobs.length === 0 ? <p className="rounded-xl bg-slate-100 p-8 text-center text-slate-600">No jobs match those filters.</p> : <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div>}
      </div>
    </Container>
  );
}
