import { useCallback, useEffect, useState } from "react";
import { getMyApplications } from "../api/applications";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await getMyApplications();
      setError("");
      setApplications(data.applications ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  return <Container className="py-8"><h1 className="text-2xl font-bold">My applications</h1><p className="mt-1 text-slate-600">Track the status of jobs you have applied to.</p><div className="mt-5"><Alert>{error}</Alert></div>{loading ? <p className="py-10 text-center text-slate-500">Loading applications…</p> : !error && applications.length === 0 ? <p className="mt-5 rounded-xl bg-slate-100 p-8 text-center text-slate-600">You have not applied to any jobs yet.</p> : <div className="mt-5 space-y-3">{applications.map((application) => <article key={application.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-bold">{application.job_title}</h2><p className="text-sm text-slate-600">{application.company_name}</p></div><span className="h-fit rounded-full bg-blue-50 px-3 py-1 text-sm capitalize text-blue-800">{application.status}</span></div><p className="mt-3 text-xs text-slate-500">Applied {new Date(application.created_at).toLocaleDateString()}</p></article>)}</div>}</Container>;
}
