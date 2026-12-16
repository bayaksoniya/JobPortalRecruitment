import { api } from "./client";

export const getMyApplications = () => api("/applications/mine");
export const getEmployerApplications = (status) => api(`/applications/employer${status ? `?status=${encodeURIComponent(status)}` : ""}`);
export const updateApplicationStatus = (id, status) => api(`/applications/${id}/status`, { method: "PATCH", body: { status } });
