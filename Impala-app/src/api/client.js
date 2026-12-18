const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function api(path, { body, ...options } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    ...options,
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(typeof data.detail === "string" ? data.detail : `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}