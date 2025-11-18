import type { IShowroomDetail } from "./showroom";

export interface IRecommend {
  name: string;
  section_idx: number;
}

export interface IRecommendList {
  section_idx: number;
  items: IShowroomDetail[];
}
