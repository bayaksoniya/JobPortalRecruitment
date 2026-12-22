import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";

const emptyJob = {
  title: "", description: "", location: "", categoryId: "", jobType: "full_time",
  salaryMin: "", salaryMax: "", skills: "", deadline: "",
};

function jobToForm(job) {
  if (!job) return emptyJob;
  return {
    title: job.title ?? "", description: job.description ?? "",
    location: job.location ?? "", categoryId: String(job.category_id ?? ""),
    jobType: job.job_type ?? "full_time", salaryMin: job.salary_min ?? "",
    salaryMax: job.salary_max ?? "", skills: (job.skills ?? []).join(", "),
    deadline: job.deadline ?? "",
  };
}

export default function JobForm({ initialJob, onSubmit, onCancel, submitting, companies = [], requireCompany = false }) {
  const [form, setForm] = useState(() => jobToForm(initialJob));
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getCategories()
      .then((data) => active && setCategories(data.categories ?? []))
      .catch((requestError) => active && setError(requestError.message));
    return () => { active = false; };
  }, []);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      await onSubmit({
        ...form,
        categoryId: Number(form.categoryId),
        salaryMin: form.salaryMin === "" ? null : Number(form.salaryMin),
        salaryMax: form.salaryMax === "" ? null : Number(form.salaryMax),
        skills: form.skills.split(",").map((skill) => skill.trim()).filter(Boolean),
      });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <Alert>{error}</Alert>
      {requireCompany && <Input as="select" id="job-company" name="companyId" label="Company" value={form.companyId ?? ""} onChange={change} required>
        <option value="">Choose a company</option>
        {companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}
      </Input>}
      <Input id="job-title" name="title" label="Job title" value={form.title} onChange={change} required minLength={3} maxLength={150} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="job-description" className="text-sm font-semibold text-slate-700">Description</label>
        <textarea id="job-description" name="description" value={form.description} onChange={change} required minLength={10} rows={5} className="w-full rounded-lg border border-slate-300 p-3 text-sm" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="job-location" name="location" label="Location" value={form.location} onChange={change} required />
        <Input as="select" id="job-category" name="categoryId" label="Category" value={form.categoryId} onChange={change} required>
          <option value="">Choose a category</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </Input>
        <Input as="select" id="job-type" name="jobType" label="Employment type" value={form.jobType} onChange={change}>
          {[["full_time", "Full time"], ["part_time", "Part time"], ["shift", "Shift"], ["contract", "Contract"], ["internship", "Internship"]].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Input>
        <Input id="job-deadline" name="deadline" type="date" label="Application deadline" value={form.deadline} onChange={change} required />
        <Input id="salary-min" name="salaryMin" type="number" min="0" label="Minimum salary (NPR)" value={form.salaryMin} onChange={change} />
        <Input id="salary-max" name="salaryMax" type="number" min="0" label="Maximum salary (NPR)" value={form.salaryMax} onChange={change} />
      </div>
      <Input id="job-skills" name="skills" label="Skills (comma separated)" value={form.skills} onChange={change} />
      <div className="flex gap-3">
        <Button type="submit" disabled={submitting || categories.length === 0}>{submitting ? "Saving…" : "Save job"}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
