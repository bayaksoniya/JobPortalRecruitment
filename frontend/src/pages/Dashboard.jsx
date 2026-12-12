import { useNavigate } from "react-router-dom";
import Container from "../Components/layout/Container";
import Button from "../Components/ui/Button";
import { useAuth } from "../context/AuthContext";

const ROLE_LABELS = {
  job_seeker: "Job seeker",
  employer: "Employer",
  admin: "Admin",
};

function formatDateTime(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const details = [
    ["User name", user.name],
    ["Role", ROLE_LABELS[user.role] ?? user.role],
    ["Created at", formatDateTime(user.created_at)],
    ["Email", user.email],
  ];

  return (
    <div className="min-h-[calc(100vh-82px)] bg-[#f3f7fd] py-6">
      <Container>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Dashboard</h1>
            <p className="text-xs text-slate-500">Welcome back, {user.name}.</p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="!min-h-0 !h-8 !rounded-md !px-4 !text-xs"
          >
            Log out
          </Button>
        </div>

        <section
          aria-label="Account details"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {details.slice(0, 3).map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg border border-[#e4ebf5] bg-white px-4 py-3 shadow-sm"
            >
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 break-words text-sm font-bold text-blue-600">
                {value}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-3 rounded-lg border border-[#e4ebf5] bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-slate-800">Account information</h2>
          <dl className="mt-2 divide-y divide-slate-100 text-xs">
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2">
                <dt className="text-slate-500">{label}</dt>
                <dd className="break-all text-right font-medium text-slate-800">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </div>
  );
}
