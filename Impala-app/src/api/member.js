import { api } from "./client";

export const listMembers = () => api("/api/members");
export const createMember = (data) => api("/api/members", { method: "POST", body: data });
export const updateMember = (id, data) => api(`/api/members/${id}`, { method: "PUT", body: data });
export const renewMember = (id) => api(`/api/members/${id}/renew`, { method: "POST" });
export const deleteMember = (id) => api(`/api/members/${id}`, { method: "DELETE" });
export const removeInactive = () => api("/api/members/remove-inactive", { method: "POST" });