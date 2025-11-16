import type { IShowroomDetail } from "../../../../types/api/showroom";
import Info from "./Info";
import Owner from "./Owner";
import TopImage from "./TopImage";
import UsedItems from "./UsedItems";

interface IProps {
  data: IShowroomDetail;
}

export default function Room({ data }: IProps) {
  return (
    <div>
      <TopImage thumb={data.thumb_img} title={data.title} />
      <UsedItems items={data.room_items} />
      <Info
        categories={data.categories}
        title={data.title}
        desc={data.description}
      />
      <Owner name={data.member_name} profile={data.profile_img} />
    </div>
  );
}
