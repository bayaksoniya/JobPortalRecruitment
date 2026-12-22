import { api } from "./client";

export const getCategories = () => api("/categories");
export const createCategory = (body) => api("/categories", { method: "POST", body });
export const updateCategory = (id, body) => api(`/categories/${id}`, { method: "PUT", body });
export const deleteCategory = (id) => api(`/categories/${id}`, { method: "DELETE" });
