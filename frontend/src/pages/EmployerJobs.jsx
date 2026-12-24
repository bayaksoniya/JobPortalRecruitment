import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createJob, deleteJob, getMyJobs, updateJob } from "../api/jobs";
import Container from "../components/layout/Container";
import JobForm from "../components/jobs/JobForm";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function EmployerJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formJob, setFormJob] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(null);

  const loadJobs = useCallback(async () => {
    try {
      const data = await getMyJobs();
      setError("");
      setJobs(data.jobs ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void Promise.resolve().then(loadJobs); }, [loadJobs]);

  async function saveJob(fields) {
    setSaving(true);
    try {
      if (formJob) await updateJob(formJob.id, fields);
      else await createJob(fields);
      setShowForm(false);
      setFormJob(null);
      setNotice(formJob ? "Job updated." : "Job created.");
      await loadJobs();
    } finally {
      setSaving(false);
    }
  }

  async function removeJob(id) {
    setError("");
    try {
      await deleteJob(id);
      setConfirming(null);
      setNotice("Job deleted.");
      await loadJobs();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <Container className="py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold">My job listings</h1><p className="mt-1 text-slate-600">Create and manage your company’s openings.</p></div>
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/employer/applications" variant="outline">Applications</Button>
          <Button onClick={() => { setFormJob(null); setShowForm(true); }}>Create job</Button>
        </div>
      </div>
      <div className="mt-5 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>
      {showForm && <div className="mt-5"><h2 className="mb-3 text-lg font-bold">{formJob ? "Edit job" : "New job"}</h2><JobForm key={formJob?.id ?? "new"} initialJob={formJob} onSubmit={saveJob} onCancel={() => setShowForm(false)} submitting={saving} /></div>}
      <section className="mt-6 space-y-3" aria-label="My job listings">
        {loading ? <p className="py-8 text-center text-slate-500">Loading your jobs…</p> : !error && jobs.length === 0 ? (
          <div className="rounded-xl bg-slate-100 p-8 text-center text-slate-600"><p>You have not posted any jobs yet.</p><Button className="mt-4" onClick={() => { setFormJob(null); setShowForm(true); }}>Create your first job</Button></div>
        ) : jobs.map((job) => (
          <article key={job.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="font-bold">{job.title}</h2>
                <p className="mt-1 text-sm capitalize text-slate-600">{job.location} · {job.category_name} · {job.job_type?.replaceAll("_", " ")} · Deadline {job.deadline}</p>
                <p className="mt-3 line-clamp-2 text-sm text-slate-600">{job.description}</p>
                {(job.salary_min || job.salary_max) && <p className="mt-2 text-sm font-medium text-slate-700">Salary: NPR {job.salary_min ?? "—"} – {job.salary_max ?? "—"}</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button as={Link} to="/employer/applications" variant="outline">Applications</Button>
                <Button variant="outline" onClick={() => { setFormJob(job); setShowForm(true); }}>Edit</Button>
                <Button variant="ghost" onClick={() => setConfirming(job.id)}>Delete</Button>
              </div>
            </div>
            {confirming === job.id && <div className="mt-4 rounded-lg bg-red-50 p-4 text-sm"><p>Delete “{job.title}”? This cannot be undone.</p><div className="mt-3 flex gap-2"><Button onClick={() => removeJob(job.id)}>Confirm delete</Button><Button variant="outline" onClick={() => setConfirming(null)}>Cancel</Button></div></div>}
          </article>
        ))}
      </section>
    </Container>
  );
}
