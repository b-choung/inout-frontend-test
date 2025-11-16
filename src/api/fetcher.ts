import { client } from "./client";

export const fetcher = async (url: string) => {
  const data = await client(url);

  if (data.room_items) {
    data.room_items = data.room_items.map((item: any) => ({
      ...item,
      active: Boolean(item.active),
      new: Boolean(item.new),
    }));
  }

  return data;
};
