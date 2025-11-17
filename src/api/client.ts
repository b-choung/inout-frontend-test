export async function client(url: string, options?: RequestInit) {
  const res = await fetch(url, {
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
