import { useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDrag } from "@use-gesture/react";

import defaultProfile from "../../../../../assets/img/profile_default.webp";
import type { IShowroomDetail } from "../../../../../shared/types/api/showroom";

interface IProps {
  data: IShowroomDetail[];
}

export default function Item({ data }: IProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLUListElement>(null);

  const onClickItem = (roomId: number) => {
    navigate(`/showRoom/${roomId}`);
  };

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
    <ul
      ref={scrollRef}
      className="flex gap-2.5 overflow-hidden touch-pan-y select-none"
    >
      {data.map((item) => (
        <li
          onClick={() => onClickItem(item.showroom_idx)}
          className={`${
            Number(id) === item.showroom_idx
              ? "cursor-not-allowed"
              : "cursor-pointer"
          }`}
          key={item.showroom_idx}
        >
          <div className="w-[148px] h-[193px] rounded-2xl overflow-hidden">
            <img src={item.thumb_img} draggable={false} alt={item.title} />
          </div>
          <div>
            <p className="w-[140px] text-[13px] font-medium truncate">
              {item.title}
            </p>
            <div className="flex gap-1.5">
              <div className="w-4 h-4 rounded-full overflow-hidden">
                <img
                  src={
                    item.profile_img === "0" ? defaultProfile : item.profile_img
                  }
                  alt={item.member_name}
                />
              </div>
              <p className="text-[#8D949F] text-[11px] font-medium">
                {item.member_name}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
