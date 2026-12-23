const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}/api/tickets${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  if (response.status === 204) return null;

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.errors?.join(", ") || data.error || "Request failed");
  }
  return data;
}

export const getTickets = () => request();
export const getTicket = (id) => request(`/${id}`);
export const createTicket = (ticket) =>
  request("", { method: "POST", body: JSON.stringify(ticket) });
export const updateTicket = (id, changes) =>
  request(`/${id}`, { method: "PUT", body: JSON.stringify(changes) });
export const deleteTicket = (id) => request(`/${id}`, { method: "DELETE" });