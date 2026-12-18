import { api } from "./client";

export const listMatches = () => api("/api/scores");
export const createMatch = (data) => api("/api/scores", { method: "POST", body: data });
export const updateMatch = (id, data) => api(`/api/scores/${id}`, { method: "PUT", body: data });
export const deleteMatch = (id) => api(`/api/scores/${id}`, { method: "DELETE" });