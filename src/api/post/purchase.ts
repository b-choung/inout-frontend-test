import { post } from "../postFetcher";
import { EP_ITEM_PURCHASE } from "../endpoints";

type ItemsPayload = {
  items: number[];
};

export const purchaseItems = (payload: ItemsPayload) =>
  post<{ success: boolean; message?: string }>(EP_ITEM_PURCHASE, payload);
