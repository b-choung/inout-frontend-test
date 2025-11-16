const baseUrl = import.meta.env.VITE_API_ENDPOINT || "http://localhost:8080";

export async function client(url: string, options?: RequestInit) {
  const res = await fetch(`${baseUrl}${url}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.text().catch(() => "");
    throw new Error(errorData || "API Error");
  }

  return res.json();
}
