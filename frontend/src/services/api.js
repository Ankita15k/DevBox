const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const API_BASE = `${API_ORIGIN}/api/v1`;

export async function fetchHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchTools(query = "") {
  try {
    const url = query
      ? `${API_BASE}/tools?q=${encodeURIComponent(query)}`
      : `${API_BASE}/tools`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    return data.tools;
  } catch {
    return null;
  }
}
