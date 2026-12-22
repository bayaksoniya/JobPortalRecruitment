import { useCallback, useEffect, useState } from "react";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../api/categories";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirming, setConfirming] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await getCategories();
      setError("");
      setCategories(data.categories ?? []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await createCategory({ name: name.trim(), description: description.trim() });
      setName("");
      setDescription("");
      setNotice("Category created.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveEdit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await updateCategory(editing.id, { name: editing.name.trim(), description: editing.description.trim() });
      setEditing(null);
      setNotice("Category updated.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id) {
    setError("");
    try {
      await deleteCategory(id);
      setConfirming(null);
      setNotice("Category deleted.");
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <Container className="py-8">
      <h1 className="text-2xl font-bold">Manage categories</h1>
      <p className="mt-1 text-slate-600">Categories are used to organize job listings.</p>
      <div className="mt-5 space-y-3"><Alert>{error}</Alert><Alert type="success">{notice}</Alert></div>
      <form onSubmit={submit} className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_2fr_auto] md:items-end">
        <Input id="category-name" label="Category name" value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={50} />
        <Input id="category-description" label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
        <Button type="submit" disabled={saving}>{saving ? "Adding…" : "Add category"}</Button>
      </form>
      {loading ? <p className="py-10 text-center text-slate-500">Loading categories…</p> : !error && categories.length === 0 ? (
        <p className="mt-5 rounded-xl bg-slate-100 p-8 text-center text-slate-600">No categories found.</p>
      ) : (
        <div className="mt-5 space-y-3">
          {categories.map((category) => (
            <article key={category.id} className="rounded-xl border border-slate-200 bg-white p-4">
              {editing?.id === category.id ? (
                <form onSubmit={saveEdit} className="grid gap-3 md:grid-cols-[1fr_2fr_auto] md:items-end">
                  <Input id={`edit-category-name-${category.id}`} label="Category name" value={editing.name} onChange={(event) => setEditing((current) => ({ ...current, name: event.target.value }))} required minLength={2} maxLength={50} />
                  <Input id={`edit-category-description-${category.id}`} label="Description" value={editing.description} onChange={(event) => setEditing((current) => ({ ...current, description: event.target.value }))} />
                  <div className="flex gap-2"><Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button><Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button></div>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><h2 className="font-bold">{category.name}</h2><p className="text-sm text-slate-600">{category.description}</p></div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => { setError(""); setEditing({ id: category.id, name: category.name, description: category.description ?? "" }); setConfirming(null); }}>Edit</Button>
                    <Button variant="ghost" onClick={() => { setEditing(null); setConfirming(category.id); }}>Delete</Button>
                  </div>
                </div>
              )}
              {confirming === category.id && <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm">Delete this category?<div className="mt-2 flex gap-2"><Button onClick={() => remove(category.id)}>Confirm</Button><Button variant="outline" onClick={() => setConfirming(null)}>Cancel</Button></div></div>}
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
