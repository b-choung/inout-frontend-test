import { client } from "./client";

export async function post<T = any>(url: string, body: object): Promise<T> {
  return client(url, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
