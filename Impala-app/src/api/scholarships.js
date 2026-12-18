import { api } from "./client";

export const listCandidates = (limit = 5) => api(`/api/scholarships/candidates?limit=${limit}`);
export const listScholarships = () => api("/api/scholarships");
export const nominate = (data) => api("/api/scholarships", { method: "POST", body: data });
export const updateScholarship = (id, data) => api(`/api/scholarships/${id}`, { method: "PUT", body: data });
export const deleteScholarship = (id) => api(`/api/scholarships/${id}`, { method: "DELETE" });