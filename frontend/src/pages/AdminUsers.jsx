import { useCallback, useEffect, useState } from "react";
import { deleteUser, getUsers, updateUserStatus } from "../api/admin";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirming, setConfirming] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await getUsers();
      setError("");
      setUsers(data.users ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function setStatus(user) {
    setError("");
    try {
      await updateUserStatus(user.id, user.status === "flagged" ? "active" : "flagged");
      setNotice(`Account status updated for ${user.name}.`);
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function remove(id) {
    setError("");
    try {
      await deleteUser(id);
      setConfirming(null);
      setNotice("User account deleted.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return <Container className="py-8"><h1 className="text-2xl font-bold">Manage users</h1><p className="mt-1 text-slate-600">Review accounts, flag users, or remove accounts.</p><div className="mt-5 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>{loading ? <p className="py-10 text-center text-slate-500">Loading users…</p> : !error && users.length === 0 ? <p className="mt-5 rounded-xl bg-slate-100 p-8 text-center text-slate-600">No users found.</p> : <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr>{["Name", "Email", "Role", "Status", "Actions"].map((label) => <th key={label} className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{users.map((user) => <tr key={user.id}><td className="px-4 py-3 font-medium">{user.name}</td><td className="px-4 py-3">{user.email}</td><td className="px-4 py-3 capitalize">{user.role.replaceAll("_", " ")}</td><td className="px-4 py-3 capitalize">{user.status}</td><td className="px-4 py-3"><div className="flex gap-2"><Button variant="outline" onClick={() => setStatus(user)}>{user.status === "flagged" ? "Unflag" : "Flag"}</Button><Button variant="ghost" onClick={() => setConfirming(user.id)}>Delete</Button></div>{confirming === user.id && <div className="mt-2 rounded bg-red-50 p-3">Delete {user.name}?<div className="mt-2 flex gap-2"><Button onClick={() => remove(user.id)}>Confirm</Button><Button variant="outline" onClick={() => setConfirming(null)}>Cancel</Button></div></div>}</td></tr>)}</tbody></table></div>}</Container>;
}
