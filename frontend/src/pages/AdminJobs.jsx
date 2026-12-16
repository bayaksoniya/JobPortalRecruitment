import { useCallback, useEffect, useState } from "react";
import { deleteJob, updateJob } from "../api/jobs";
import { getAdminJobs } from "../api/admin";
import Container from "../components/layout/Container";
import JobForm from "../components/jobs/JobForm";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirming, setConfirming] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getAdminJobs();
      setError("");
      setJobs(data.jobs ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function remove(id) {
    setError("");
    try {
      await deleteJob(id);
      setConfirming(null);
      setNotice("Job deleted.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function save(fields) {
    setSaving(true);
    try {
      await updateJob(editing.id, fields);
      setEditing(null);
      setNotice("Job updated.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSaving(false);
    }
  }

  return <Container className="py-8"><h1 className="text-2xl font-bold">Manage jobs</h1><p className="mt-1 text-slate-600">Admins can update or remove any job listing.</p><div className="mt-5 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>{editing && <section className="mt-5"><h2 className="mb-3 text-lg font-bold">Edit {editing.title}</h2><JobForm key={editing.id} initialJob={editing} onSubmit={save} onCancel={() => setEditing(null)} submitting={saving} /></section>}{loading ? <p className="py-10 text-center text-slate-500">Loading jobs…</p> : !error && jobs.length === 0 ? <p className="mt-5 rounded-xl bg-slate-100 p-8 text-center text-slate-600">No jobs found.</p> : <div className="mt-5 space-y-3">{jobs.map((job) => <article key={job.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-bold">{job.title}</h2><p className="text-sm text-slate-600">{job.company_name} · {job.location} · {job.category_name}</p></div><div className="flex gap-2"><Button variant="outline" onClick={() => setEditing(job)}>Edit</Button><Button variant="ghost" onClick={() => setConfirming(job.id)}>Delete</Button></div></div>{confirming === job.id && <div className="mt-3 rounded-lg bg-red-50 p-4 text-sm">Delete “{job.title}”?<div className="mt-2 flex gap-2"><Button onClick={() => remove(job.id)}>Confirm delete</Button><Button variant="outline" onClick={() => setConfirming(null)}>Cancel</Button></div></div>}</article>)}</div>}</Container>;
}
