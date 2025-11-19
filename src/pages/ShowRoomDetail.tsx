import { useState } from "react";
import { useParams } from "react-router-dom";
import useSWR from "swr";
import { Toaster } from "react-hot-toast";

import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import Top from "../components/common/Top";
import Bottom from "../components/common/Bottom";
import BottomSheet from "../components/common/BottomSheet";
import UsedItemPurchase from "../components/UsedItemPurchase.tsx";
import Modal from "../components/common/Modal.tsx";
import PurchaseConfirm from "../components/modalContent/PurchaseConfirm.tsx";
import ScrollRestoration from "../components/common/ScrollRestoration.tsx";
import Loading from "../components/common/Loading.tsx";

import {
  EP_BOTTOM_SECTION,
  EP_SHOWROOM_DETAIL,
} from "../shared/constant/endpoints.ts";
import { TOAST_OPTIONS } from "../shared/constant/toast.ts";
import type { IRoomItem } from "../shared/types/api/showroom.ts";

function ShowRoomDetail() {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [isModalOn, setIsModalOn] = useState(false);
  const [checkedList, setCheckedList] = useState<IRoomItem[]>([]);
  const { id } = useParams();
  const { data: roomData, isLoading: isRoomLoading } = useSWR(
    EP_SHOWROOM_DETAIL(id || "")
  );
  const { data: recommendData, isLoading: isRecommendLoading } = useSWR(
    `${EP_BOTTOM_SECTION}?roomId=${id}`
  );

  if (isRoomLoading || isRecommendLoading) {
    return (
      <>
        <Top />
        <Loading />
        <Bottom />
      </>
    );
  }

  return (
    <>
      <div className="relative pt-11 pb-[34px] w-[375px] mx-auto shadow-2xl">
        <Top />
        <Nav />
        {roomData && (
          <Room data={roomData} setIsBottomSheetOpen={setIsBottomSheetOpen} />
        )}
        <div className="h-2.5 bg-[#EEF1F3]" />
        {recommendData && <Recommend recommendData={recommendData} />}
        <Bottom />
        {isBottomSheetOpen && (
          <BottomSheet
            isBottomSheetOpen={isBottomSheetOpen}
            setIsBottomSheetOpen={setIsBottomSheetOpen}
          >
            <UsedItemPurchase
              checkedList={checkedList}
              setCheckedList={setCheckedList}
              itemsData={roomData?.room_items ?? []}
              setIsModalOn={setIsModalOn}
            />
          </BottomSheet>
        )}
        {isModalOn && (
          <Modal>
            <PurchaseConfirm
              setIsModalOn={setIsModalOn}
              checkedList={checkedList}
            />
          </Modal>
        )}
        <Toaster {...TOAST_OPTIONS} />
      </div>
      <ScrollRestoration />
    </>
  );
}

export default ShowRoomDetail;
