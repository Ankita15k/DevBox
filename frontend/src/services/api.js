const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "")
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api\/v1$/, "");
const API_BASE = `${API_ORIGIN}/api/v1`;

async function request(path, options = {}) {
  const token = localStorage.getItem("devbox_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchHealth() {
  try {
    return await request("/health");
  } catch {
    return null;
  }
}

export async function fetchTools(query = "", category = "") {
  try {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    const qs = params.toString() ? `?${params.toString()}` : "";
    const data = await request(`/tools${qs}`);
    return data.tools;
  } catch {
    return null;
  }
}

export const authApi = {
  register: (payload) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),
  updateProfile: (payload) =>
    request("/auth/profile", { method: "PATCH", body: JSON.stringify(payload) }),
};

export const snippetsApi = {
  list: (query = "", language = "") => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (language) params.set("language", language);
    const qs = params.toString() ? `?${params.toString()}` : "";
    return request(`/snippets${qs}`);
  },
  create: (payload) =>
    request("/snippets", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`/snippets/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id) => request(`/snippets/${id}`, { method: "DELETE" }),
  share: (id) => request(`/snippets/${id}/share`, { method: "POST" }),
  revokeShare: (id) => request(`/snippets/${id}/share`, { method: "DELETE" }),
  getShared: (token) => request(`/shared/${token}`),
};

export const favoritesApi = {
  list: () => request("/favorites"),
  add: (toolId) =>
    request("/favorites", { method: "POST", body: JSON.stringify({ toolId }) }),
  remove: (toolId) => request(`/favorites/${toolId}`, { method: "DELETE" }),
};

export const adminApi = {
  users: () => request("/admin/users"),
  updateRole: (id, role) =>
    request(`/admin/users/${id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    }),
  updateStatus: (id, isActive) =>
    request(`/admin/users/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ isActive }),
    }),
  analytics: () => request("/admin/analytics"),
};
