import { Link } from "react-router-dom";
import Card from "../ui/Card";

export default function JobCard({ job }) {
  const salary = job.salary_min || job.salary_max
    ? `NPR ${job.salary_min ?? "—"} – ${job.salary_max ?? "—"}`
    : "Salary not listed";
  return (
    <Card className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-900">{job.title}</h2>
          <p className="text-sm text-slate-600">{job.company_name}</p>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">{job.category_name}</span>
      </div>
      <p className="text-sm text-slate-600">{job.location} · {job.job_type?.replaceAll("_", " ")}</p>
      <p className="text-sm font-medium text-slate-800">{salary}</p>
      <div className="mt-auto pt-2">
        <Link className="font-semibold text-blue-700 hover:underline" to={`/jobs/${job.id}`}>View details →</Link>
      </div>
    </Card>
  );
}
