import { useState } from "react";
import { useParams } from "react-router-dom";
import useSWR from "swr";
import { Toaster } from "react-hot-toast";

import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import BottomSheet from "../components/common/BottomSheet";
import UsedItemPurchase from "../components/UsedItemPurchase.tsx";
import Modal from "../components/common/Modal.tsx";
import PurchaseConfirm from "../components/modalContent/PurchaseConfirm.tsx";
import ScrollRestoration from "../components/common/ScrollRestoration.tsx";
import Loading from "../components/common/Loading.tsx";
import Fallback from "../components/common/Fallback.tsx";
import Layout from "../components/common/Layout.tsx";

import {
  EP_BOTTOM_SECTION,
  EP_SHOWROOM_DETAIL,
} from "../shared/constant/endpoints.ts";
import { TOAST_OPTIONS } from "../shared/constant/toast.ts";
import type { IRoomItem } from "../shared/types/api/showroom.ts";
import { isEmpty } from "../shared/utils/index.ts";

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
      <Layout>
        <Loading />
      </Layout>
    );
  }

  if (isEmpty(roomData) || isEmpty(recommendData)) {
    return (
      <Layout>
        <Fallback />
      </Layout>
    );
  }

  return (
    <Layout>
      <Nav />

      <Room data={roomData} setIsBottomSheetOpen={setIsBottomSheetOpen} />
      <div className="h-2.5 bg-[#EEF1F3]" />
      <Recommend recommendData={recommendData} />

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
      <ScrollRestoration />
    </Layout>
  );
}

export default ShowRoomDetail;
