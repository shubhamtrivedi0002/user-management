import { User, UsersResponse } from "./types";

const API_BASE = "http://localhost:5000/api";

export async function fetchUsers(
  search = "",
  page = 1,
  limit = 5
): Promise<UsersResponse> {
  const params = new URLSearchParams({
    search,
    page: String(page),
    limit: String(limit),
  });
  const res = await fetch(`${API_BASE}/users?${params}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to fetch users");
  }
  return res.json();
}

export async function fetchUser(id: number): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${id}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to fetch user");
  }
  return res.json();
}

export async function createUser(
  data: Pick<User, "name" | "email" | "role">
): Promise<User> {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create user");
  }
  return res.json();
}

export async function updateUser(
  id: number,
  data: Pick<User, "name" | "email" | "role">
): Promise<User> {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update user");
  }
  return res.json();
}

export async function deleteUser(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to delete user");
  }
}
