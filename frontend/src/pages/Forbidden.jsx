import { Link } from "react-router-dom";
import Container from "../components/layout/Container";

export default function Forbidden() {
  return <Container className="py-20 text-center"><p className="text-sm font-semibold uppercase tracking-wide text-red-700">403 · Forbidden</p><h1 className="mt-2 text-3xl font-bold">You do not have access to this page</h1><p className="mt-3 text-slate-600">Your account role does not have permission for this action.</p><Link to="/dashboard" className="mt-6 inline-block font-semibold text-blue-700">Return to dashboard</Link></Container>;
}
