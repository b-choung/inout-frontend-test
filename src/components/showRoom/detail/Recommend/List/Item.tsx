import type { IShowroomDetail } from "../../../../../types/api/showroom";

interface IProps {
  data: IShowroomDetail[];
}

export default function Item({ data }: IProps) {
  return (
    <ul className="flex gap-2.5 overflow-hidden touch-pan-y">
      {data.map((item) => (
        <li key={item.showroom_idx}>
          <div className="w-[148px] h-[193px] rounded-2xl overflow-hidden">
            <img src={item.thumb_img} draggable={false} alt={item.title} />
          </div>
          <div>
            <p className="text-[13px] font-medium">{item.title}</p>
            <div className="flex gap-1.5">
              <div className="w-4 h-4 rounded-full overflow-hidden">
                <img src={item.profile_img} alt={item.member_name} />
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
