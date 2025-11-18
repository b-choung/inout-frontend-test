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
import Modal from "../components/common/Modal.tsx";
import PurchaseConfirm from "../components/modalContent/PurchaseConfirm.tsx";

function ShowRoomDetail() {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [isModalOn, setIsModalOn] = useState(false);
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
      {isBottomSheetOpen && (
        <BottomSheet
          isBottomSheetOpen={isBottomSheetOpen}
          setIsBottomSheetOpen={setIsBottomSheetOpen}
        >
          <UsedItemPurchase
            itemsData={roomData?.room_items ?? []}
            setIsModalOn={setIsModalOn}
          />
        </BottomSheet>
      )}
      {isModalOn && (
        <Modal>
          <PurchaseConfirm />
        </Modal>
      )}
    </div>
  );
}

export default ShowRoomDetail;
