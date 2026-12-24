import { api } from "./client";

export const updateProfile = (body) => api("/profile", { method: "PUT", body });
export const updateProfilePicture = (body) => api("/profile/picture", { method: "PUT", body });
export const deleteOwnAccount = () => api("/profile", { method: "DELETE" });
