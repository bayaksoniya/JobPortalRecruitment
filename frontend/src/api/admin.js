import { api } from "./client";

export const getAdminStats = () => api("/admin/stats");
export const getAdminJobs = () => api("/admin/jobs");
export const getAdminCompanies = () => api("/admin/companies");
export const createAdminJob = (body) => api("/admin/jobs", { method: "POST", body });
export const getUsers = (role) => api(`/admin/users${role ? `?role=${encodeURIComponent(role)}` : ""}`);
export const updateUserStatus = (id, status) => api(`/admin/users/${id}/status`, { method: "PATCH", body: { status } });
export const deleteUser = (id) => api(`/admin/users/${id}`, { method: "DELETE" });
