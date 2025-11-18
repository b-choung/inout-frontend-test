export async function client(url: string, options?: RequestInit) {
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "");
    throw {
      status: res.status,
      message: errorText || res.statusText || "API Error",
    };
  }

  return res.json();
}
