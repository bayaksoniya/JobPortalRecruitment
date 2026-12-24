import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, UserRound } from "lucide-react";
import Container from "../components/layout/Container";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { deleteOwnAccount, updateProfile, updateProfilePicture } from "../api/profile";

const API_ROOT = (import.meta.env.VITE_API_URL || "").replace(/\/api\/?$/, "");
const imageUrl = (path) => path ? `${API_ROOT}${path}` : "";

export default function Profile() {
  const { user, refresh, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user.name ?? "", email: user.email ?? "", phone: user.phone ?? "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      await updateProfile(form);
      await refresh();
      setNotice("Your profile has been updated.");
    } catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); }
  }

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const payload = new FormData(); payload.append("profilePicture", file);
      await updateProfilePicture(payload);
      await refresh();
      setNotice("Your profile picture has been updated.");
    } catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); event.target.value = ""; }
  }

  async function removeAccount() {
    setBusy(true); setError("");
    try {
      await deleteOwnAccount();
      await logout();
      navigate("/", { replace: true });
    } catch (requestError) { setError(requestError.message); setBusy(false); }
  }

  return <Container className="py-8 sm:py-10">
    <h1 className="text-2xl font-bold text-slate-900">Your profile</h1>
    <p className="mt-1 text-slate-600">Keep your account details and profile picture up to date.</p>
    <div className="mt-5 grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      <section className="h-fit rounded-xl border border-slate-200 bg-white p-5">
        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-blue-700">
          {user.profile_picture ? <img src={imageUrl(user.profile_picture)} alt={`${user.name}'s profile`} className="h-full w-full object-cover" /> : <UserRound size={44} aria-hidden="true" />}
        </div>
        <h2 className="mt-3 text-center font-semibold text-slate-900">{user.name}</h2>
        <p className="text-center text-sm capitalize text-slate-500">{user.role.replaceAll("_", " ")}</p>
        <label className={`mt-4 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 text-sm font-semibold text-blue-700 hover:bg-blue-50 ${busy ? "pointer-events-none opacity-60" : ""}`}>
          <Camera size={16} aria-hidden="true" /> Change picture
          <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} />
        </label>
        <p className="mt-2 text-center text-xs text-slate-500">JPG, PNG or WEBP · up to 5 MB</p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">Account details</h2>
        <div className="mt-4 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>
        <form onSubmit={save} className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input id="name" name="name" label="Full name or company name" value={form.name} onChange={change} required />
          <Input id="email" name="email" type="email" label="Email" value={form.email} onChange={change} required />
          <Input id="phone" name="phone" type="tel" label="Phone" value={form.phone} onChange={change} required />
          <div className="flex items-end"><Button type="submit" disabled={busy}>{busy ? "Saving..." : "Save changes"}</Button></div>
        </form>
        <div className="mt-7 border-t border-slate-200 pt-5">
          <h2 className="font-semibold text-slate-900">Delete account</h2>
          <p className="mt-1 text-sm text-slate-600">Deleting your account removes your profile and related account data.</p>
          {confirmDelete ? <div className="mt-3 flex flex-wrap items-center gap-2"><span className="mr-2 text-sm text-red-700">This cannot be undone.</span><Button disabled={busy} onClick={removeAccount}>Confirm delete</Button><Button variant="outline" disabled={busy} onClick={() => setConfirmDelete(false)}>Cancel</Button></div> : <Button variant="outline" className="mt-3 border-red-300 text-red-700 hover:bg-red-50" onClick={() => setConfirmDelete(true)}>Delete account</Button>}
        </div>
      </section>
    </div>
  </Container>;
}
