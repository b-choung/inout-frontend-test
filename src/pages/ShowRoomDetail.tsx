import { useState } from "react";
import useSWR from "swr";
import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import { useParams } from "react-router-dom";
import { EP_BOTTOM_SECTION, EP_SHOWROOM_DETAIL } from "../api/endpoints";
import Top from "../components/common/Top";
import Bottom from "../components/common/Bottom";
import BottomSheet from "../components/common/BottomSheet";
import UsedItemPurchase from "../components/UsedItemPurchase.tsx";

function ShowRoomDetail() {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const { id } = useParams();
  const { data: roomData } = useSWR(EP_SHOWROOM_DETAIL(id || ""));
  const { data: sectionsData } = useSWR(EP_BOTTOM_SECTION);

  return (
    <div className="relative pt-11 pb-[34px] w-[375px] mx-auto">
      <Top />
      <Nav />
      {roomData && (
        <Room data={roomData} setIsBottomSheetOpen={setIsBottomSheetOpen} />
      )}
      <div className="h-2.5 bg-[#EEF1F3]" />
      {sectionsData && <Recommend sectionData={sectionsData} />}
      <Bottom />
      {roomData && isBottomSheetOpen && (
        <BottomSheet onClose={() => setIsBottomSheetOpen(false)}>
          <UsedItemPurchase itemsData={roomData.room_items} />
        </BottomSheet>
      )}
    </div>
  );
}

export default ShowRoomDetail;
