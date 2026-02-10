import type { UserCreateRequest, UserDetail, UserListItem, UserUpdateRequest } from "../types/user.types";

const API_URL = "http://localhost:5197/api/users";

export async function getUsers(keyword?: string): Promise<UserListItem[]> {
  const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
  const res = await fetch(url, { method: "GET" });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Get users failed");
    } catch {
      throw new Error(errorText || "Get users failed");
    }
  }

  return res.json();
}

export async function getUserById(id: number): Promise<UserDetail> {
  const res = await fetch(`${API_URL}/${id}`, { method: "GET" });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Get user failed");
    } catch {
      throw new Error(errorText || "Get user failed");
    }
  }

  return res.json();
}

export async function updateUser(id: number, data: UserUpdateRequest): Promise<UserDetail> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Update user failed");
    } catch {
      throw new Error(errorText || "Update user failed");
    }
  }

  return res.json();
}

export async function deleteUser(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Delete user failed");
    } catch {
      throw new Error(errorText || "Delete user failed");
    }
  }
}

export async function createUser(data: UserCreateRequest): Promise<UserDetail> {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Create user failed");
    } catch {
      throw new Error(errorText || "Create user failed");
    }
  }

  return res.json();
}
