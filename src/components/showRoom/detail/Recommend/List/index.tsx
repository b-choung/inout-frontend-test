import { useRef } from "react";
import { useDrag } from "@use-gesture/react";

import Item from "./Item";

import type {
  IRecommend,
  IRecommendList,
} from "../../../../../shared/types/api/recommend";

interface IProps {
  sectionData: IRecommend;
  listData: IRecommendList;
}

export default function List({ sectionData, listData }: IProps) {
  const scrollRef = useRef<HTMLUListElement>(null);

  useDrag(
    ({ delta }) => {
      const deltaX = delta[0];
      if (scrollRef.current) {
        scrollRef.current.scrollLeft -= deltaX;
      }
    },
    {
      target: scrollRef,
      axis: "x",
      pointer: { capture: true },
      filterTaps: true,
    }
  );

  return (
    <section className="pt-[45px]">
      <p className="pb-5 text-[18px] font-bold text-tight">
        {sectionData.name}
      </p>
      <ul
        ref={scrollRef}
        className="flex gap-2.5 overflow-hidden touch-pan-y select-none"
      >
        {listData.items.map((item) => (
          <Item data={item} key={item.showroom_idx} />
        ))}
      </ul>
    </section>
  );
}
