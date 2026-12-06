import { API_BASE_URL } from "@/lib/api";
import { AdminMessage, PortfolioCMSData } from "@/types/cms";

const TOKEN_STORAGE_KEY = "chhaya_portfolio_admin_token";

export function getStoredAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredAdminToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export async function fetchPublicCMS(): Promise<PortfolioCMSData> {
  const res = await fetch(`${API_BASE_URL}/cms/`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load CMS (${res.status})`);
  }
  return res.json();
}

export async function adminLogin(
  email: string,
  password: string
): Promise<{ token: string; email: string }> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      data.detail || `Login request failed (${res.status}).`
    );
  }
  return data;
}

export async function adminCheckSession(
  token: string
): Promise<{ email: string }> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/me/`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Session expired");
  return res.json();
}

export async function adminChangePassword(
  token: string,
  current_password: string,
  new_password: string
): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/change-password/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ current_password, new_password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || "Could not update password.");
  }
  return data;
}

export async function adminUpdateCMS(
  token: string,
  payload: Partial<PortfolioCMSData>
): Promise<PortfolioCMSData> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/cms/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || "Failed to save portfolio changes.");
  }
  return data;
}

export async function adminUploadFile(
  token: string,
  file: File
): Promise<{ url: string; filename: string }> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE_URL}/cms-admin/upload/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || "File upload failed.");
  }
  return data;
}

export async function adminGetMessages(token: string): Promise<AdminMessage[]> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/messages/`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch messages.");
  return res.json();
}

export async function adminDeleteMessage(
  token: string,
  id: number
): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/cms-admin/messages/${id}/`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete message.");
}
