import { useCallback, useEffect, useState } from "react";
import { getEmployerApplications, updateApplicationStatus } from "../api/applications";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

function getResumeUrl(resume) {
  try {
    const url = new URL(resume);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export default function EmployerApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [savingId, setSavingId] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await getEmployerApplications();
      setError("");
      setApplications(data.applications ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function updateStatus(id, status) {
    setSavingId(id);
    setError("");
    try {
      await updateApplicationStatus(id, status);
      setNotice(status === "shortlisted" ? "Candidate selected and shortlisted." : "Application rejected.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <Container className="py-8">
      <h1 className="text-2xl font-bold">Applications for my jobs</h1>
      <p className="mt-1 text-slate-600">Review candidate details and CVs, then select or reject applicants.</p>
      <div className="mt-5 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>
      {loading ? <p className="py-10 text-center text-slate-500">Loading applications…</p> : !error && applications.length === 0 ? (
        <p className="mt-5 rounded-xl bg-slate-100 p-8 text-center text-slate-600">No applications have been submitted for your jobs.</p>
      ) : (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {applications.map((application) => {
            const resumeUrl = getResumeUrl(application.resume);
            return (
              <article key={application.id} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold">{application.applicant_name}</h2>
                    <a href={`mailto:${application.applicant_email}`} className="text-sm text-blue-700">{application.applicant_email}</a>
                    <p className="mt-1 text-sm text-slate-600">{application.applicant_phone}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize">{application.status}</span>
                </div>
                <p className="mt-4 text-sm font-semibold">Applied for: {application.job_title}</p>
                <p className="mt-2 text-sm text-slate-600">CV: {resumeUrl ? <a href={resumeUrl} target="_blank" rel="noreferrer" className="break-all font-medium text-blue-700 underline">Open candidate CV</a> : <span className="break-words">{application.resume}</span>}</p>
                {application.message && <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{application.message}</p>}
                <div className="mt-4 flex gap-2">
                  <Button disabled={savingId === application.id || application.status === "shortlisted"} onClick={() => updateStatus(application.id, "shortlisted")}>{application.status === "shortlisted" ? "Shortlisted" : "Select candidate"}</Button>
                  <Button variant="outline" disabled={savingId === application.id || application.status === "rejected"} onClick={() => updateStatus(application.id, "rejected")}>Reject</Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </Container>
  );
}
