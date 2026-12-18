import { api } from "./client";

export const listEvents = (upcoming = false) => api(`/api/events?upcoming=${upcoming}`);
export const createEvent = (data) => api("/api/events", { method: "POST", body: data });
export const updateEvent = (id, data) => api(`/api/events/${id}`, { method: "PUT", body: data });
export const deleteEvent = (id) => api(`/api/events/${id}`, { method: "DELETE" });