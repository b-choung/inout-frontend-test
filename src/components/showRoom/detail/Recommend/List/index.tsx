import { useRef } from "react";

import Item from "./Item";

import type {
  IRecommend,
  IRecommendList,
} from "../../../../../shared/types/api/recommend";
import useEmblaCarousel from "embla-carousel-react";

interface IProps {
  sectionData: IRecommend;
  listData: IRecommendList;
}

export default function List({ sectionData, listData }: IProps) {
  const scrollRef = useRef<HTMLUListElement>(null);
  const [emblaRef] = useEmblaCarousel({ dragFree: true });

  return (
    <section className="pt-[45px]">
      <p className="pb-5 text-[18px] font-bold text-tight">
        {sectionData.name}
      </p>
      <div className="overflow-hidden" ref={emblaRef}>
        <ul ref={scrollRef} className="flex gap-2.5 touch-pan-y">
          {listData.items.map((item) => (
            <Item data={item} key={item.showroom_idx} />
          ))}
        </ul>
      </div>
    </section>
  );
}
