import { api } from "./client";

export const listTournaments = () => api("/api/tournaments");
export const createTournament = (data) => api("/api/tournaments", { method: "POST", body: data });
export const updateTournament = (id, data) => api(`/api/tournaments/${id}`, { method: "PUT", body: data });
export const deleteTournament = (id) => api(`/api/tournaments/${id}`, { method: "DELETE" });