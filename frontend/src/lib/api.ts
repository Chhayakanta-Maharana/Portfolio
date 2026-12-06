import { TownBootstrap } from "@/types/portfolio";

function normalizeApiBaseUrl(raw?: string): string {
  const base = (raw || "http://127.0.0.1:8000/api").trim().replace(/\/+$/, "");
  return base.endsWith("/api") ? base : `${base}/api`;
}

export const API_BASE_URL = normalizeApiBaseUrl(process.env.NEXT_PUBLIC_API_URL);

export async function fetchTownData(): Promise<TownBootstrap> {
  const res = await fetch(`${API_BASE_URL}/town/`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Django API error (${res.status}) while loading town data.`);
  }
  return res.json();
}

export async function sendContactMessage(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  building_context?: string;
}): Promise<{ status: string; message: string }> {
  const res = await fetch(`${API_BASE_URL}/contact/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody?.detail || "Could not deliver your message. Please check fields."
    );
  }
  return res.json();
}
