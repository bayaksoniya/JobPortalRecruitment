import { api } from "./client";

export const getJobs = (params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value));
  return api(`/jobs${query.size ? `?${query}` : ""}`);
};
export const getJob = (id) => api(`/jobs/${id}`);
export const getMyJobs = () => api("/jobs/mine");
export const createJob = (body) => api("/jobs", { method: "POST", body });
export const updateJob = (id, body) => api(`/jobs/${id}`, { method: "PUT", body });
export const deleteJob = (id) => api(`/jobs/${id}`, { method: "DELETE" });
export const applyToJob = (id, body) => api(`/jobs/${id}/apply`, { method: "POST", body });
