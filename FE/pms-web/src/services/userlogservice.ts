import type { UserLogListItem } from "../types/userlog.types";

const API_URL = "http://localhost:5197/api/userlogs";

export async function getUserLogs(keyword?: string, userId?: number): Promise<UserLogListItem[]> {
  const params = new URLSearchParams();
  if (keyword) params.set("keyword", keyword);
  if (userId) params.set("userId", String(userId));

  const url = params.toString() ? `${API_URL}?${params.toString()}` : API_URL;
  const res = await fetch(url, { method: "GET" });

  if (!res.ok) {
    const errorText = await res.text();
    try {
      const errorJson = JSON.parse(errorText);
      throw new Error(errorJson.message || "Get user logs failed");
    } catch {
      throw new Error(errorText || "Get user logs failed");
    }
  }

  return res.json();
}
