import { useNavigate, useParams } from "react-router-dom";

import defaultProfile from "../../../../../assets/img/profile_default.webp";
import type { IShowroomDetail } from "../../../../../shared/types/api/showroom";

interface IProps {
  data: IShowroomDetail;
}

export default function Item({ data }: IProps) {
  const { id } = useParams();
  const navigate = useNavigate();

  const onClickItem = (roomId: number) => {
    navigate(`/showRoom/${roomId}`);
  };

  return (
    <li
      onClick={() => onClickItem(data.showroom_idx)}
      className={`${
        Number(id) === data.showroom_idx
          ? "cursor-not-allowed"
          : "cursor-pointer"
      }`}
    >
      <div className="w-[148px] h-[193px] rounded-2xl overflow-hidden">
        <img src={data.thumb_img} draggable={false} alt={data.title} />
      </div>
      <div>
        <p className="w-[140px] text-[13px] font-medium truncate">
          {data.title}
        </p>
        <div className="flex gap-1.5">
          <div className="w-4 h-4 rounded-full overflow-hidden">
            <img
              src={data.profile_img === "0" ? defaultProfile : data.profile_img}
              alt={data.member_name}
            />
          </div>
          <p className="text-[#8D949F] text-[11px] font-medium">
            {data.member_name}
          </p>
        </div>
      </div>
    </li>
  );
}
