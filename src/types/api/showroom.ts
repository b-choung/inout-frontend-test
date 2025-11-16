export interface IShowroomDetail {
  showroom_idx: number;
  thumb_img: string;
  title: string;
  description: string;
  status: string;
  member_name: string;
  profile_img: string;
  created_at: string;
  updated_at: string;

  room_items: IRoomItem[];
  categories: string[];
}

export interface IRoomItem {
  room_item_idx: number;
  type: string;
  name: string;
  price: number;
  color: string | null;
  img_thumb: string;
  img_origin_width: number;
  img_origin_height: number;
  color_floor: string;
  active: boolean;
  new: boolean;
  acquisition_type: "common" | "limited";
  limited_start: string | null;
  limited_end: string | null;
  created_at: string;
  updated_at: string;
}
