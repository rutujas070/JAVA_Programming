const API_BASE = "http://localhost:8080/api";

export const getToken = () => localStorage.getItem("jobportal_token");
export const getRole = () => localStorage.getItem("jobportal_role");
export const logout = () => { localStorage.removeItem("jobportal_token"); localStorage.removeItem("jobportal_role"); localStorage.removeItem("jobportal_user"); };

async function request(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (response.status === 204) return null;
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) throw new Error("Session expired or you do not have permission.");
    throw new Error(data?.message || data?.error || "Request failed");
  }
  return data;
}
export const api = {
 get: path => request(path),
 post: (path, body) => request(path,{method:"POST",body:body instanceof FormData?body:JSON.stringify(body)}),
 put: (path, body) => request(path,{method:"PUT",body:JSON.stringify(body)}),
 patch: (path, body) => request(path,{method:"PATCH",body:body ? JSON.stringify(body) : undefined}),
 del: path => request(path,{method:"DELETE"}),
 upload: (path, form) => request(path,{method:"POST",body:form}),
};
export async function requestBlob(path, options = {}) {
  const token = getToken();

  const headers = { ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error("Session expired or you do not have permission.");
    }

    throw new Error(`Request failed: ${response.status}`);
  }

  return await response.blob();
}
export async function login(email,password) {
 const data=await api.post("/auth/login",{email,password});
 localStorage.setItem("jobportal_token",data.token);
 localStorage.setItem("jobportal_role",data.role);
 return data;
}
export async function register(payload) { return api.post("/auth/register",payload); }
export function routeForRole(role) { return role==="ADMIN"?"/admin-dashboard":role==="RECRUITER"?"/dashboard":"/stud-dashboard"; }
