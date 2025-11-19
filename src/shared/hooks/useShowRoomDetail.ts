import useSWR from "swr";
import { EP_BOTTOM_SECTION, EP_SHOWROOM_DETAIL } from "../constant/endpoints";

export const useShowRoomDetail = (roomId?: string) => {
  const { data: roomData, isLoading: isRoomLoading } = useSWR(
    EP_SHOWROOM_DETAIL(roomId || "")
  );
  const { data: recommendData, isLoading: isRecommendLoading } = useSWR(
    `${EP_BOTTOM_SECTION}?roomId=${roomId}`
  );

  const isLoading = isRoomLoading || isRecommendLoading;
  const isEmptyData = !roomData || !recommendData;

  return { roomData, recommendData, isLoading, isEmptyData };
};
