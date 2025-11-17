import type { Dispatch, SetStateAction } from "react";
import type { IShowroomDetail } from "../../../../types/api/showroom";
import Info from "./Info";
import Owner from "./Owner";
import TopImage from "./TopImage";
import UsedItems from "./UsedItems";

interface IProps {
  data: IShowroomDetail;
  setIsBottomSheetOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Room({ data, setIsBottomSheetOpen }: IProps) {
  return (
    <div>
      <TopImage thumb={data.thumb_img} title={data.title} />
      <UsedItems
        items={data.room_items}
        setIsBottomSheetOpen={setIsBottomSheetOpen}
      />
      <Info
        categories={data.categories}
        title={data.title}
        desc={data.description}
      />
      <Owner name={data.member_name} profile={data.profile_img} />
    </div>
  );
}
