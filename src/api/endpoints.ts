export const baseUrl =
  import.meta.env.VITE_API_ENDPOINT || "http://localhost:8080";

export const EP_SHOWROOM_DETAIL = (showroomId: number | string) =>
  `${baseUrl}/api/showroom/${showroomId}`;
export const EP_BOTTOM_SECTION = `${baseUrl}/api/bottom/section`;
export const EP_BOTTOM_SECTION_ITEMS = (sectionId: number | string) =>
  `${baseUrl}/api/bottom/section/${sectionId}`;
export const EP_PURCHASED = `${baseUrl}/api/purchased`;
export const EP_POINT = `${baseUrl}/api/point`;
export const EP_ITEM_PURCHASE = `${baseUrl}/api/item`;
export const EP_RESET_DB = `${baseUrl}/api/reset`;
