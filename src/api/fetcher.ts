import { client } from "./client";

export const fetcher = (url: string) => client(url);
