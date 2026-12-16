import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { applyToJob, getJob } from "../api/jobs";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [resume, setResume] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    getJob(id).then((data) => active && setJob(data)).catch((requestError) => active && setError(requestError.message)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  async function submitApplication(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      await applyToJob(id, { resume, message });
      setNotice("Your application has been submitted.");
      setResume("");
      setMessage("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Container className="py-10"><p className="text-center text-slate-500">Loading job…</p></Container>;
  if (error && !job) return <Container className="py-10"><Alert>{error}</Alert></Container>;
  if (!job) return null;

  return (
    <Container className="py-8">
      <Link to="/jobs" className="text-sm font-semibold text-blue-700">← Back to jobs</Link>
      <article className="mt-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-blue-700">{job.category_name}</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">{job.title}</h1>
        <p className="mt-2 text-slate-600">{job.company_name} · {job.location}</p>
        <p className="mt-4 text-sm text-slate-600">{job.job_type?.replaceAll("_", " ")} · Deadline {job.deadline}</p>
        <div className="prose mt-6 max-w-none whitespace-pre-wrap text-slate-700">{job.description}</div>
        {job.skills?.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{job.skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-sm">{skill}</span>)}</div>}
      </article>
      {user?.role === "job_seeker" && job.is_open && <form onSubmit={submitApplication} className="mt-5 max-w-2xl space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-bold">Apply for this job</h2>
        <Alert>{error}</Alert><Alert type="success">{notice}</Alert>
        <label className="block text-sm font-semibold">Resume link or file name<input required maxLength={500} value={resume} onChange={(event) => setResume(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" /></label>
        <label className="block text-sm font-semibold">Message (optional)<textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1000} rows={4} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" /></label>
        <Button type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit application"}</Button>
      </form>}
      {!user && <p className="mt-5 text-sm text-slate-600"><Link to="/login" className="font-semibold text-blue-700">Log in</Link> as a job seeker to apply.</p>}
    </Container>
  );
}
