import type { Dispatch, SetStateAction } from "react";
import useSWR from "swr";

import Apple from "../../icon/Apple";
import Checkbox from "../../common/Checkbox";
import { EP_POINT } from "../../../shared/constant/endpoints";
import type { IRoomItem } from "../../../shared/types/api/showroom";

interface IProps {
  total: number;
  isAllChecked: boolean;
  setCheckedList: Dispatch<SetStateAction<IRoomItem[]>>;
  availableItems: IRoomItem[];
}
export default function Top({
  total,
  isAllChecked,
  setCheckedList,
  availableItems,
}: IProps) {
  const { data } = useSWR(EP_POINT);

  const onClickAllCheck = () => {
    if (isAllChecked) {
      setCheckedList([]);
    } else {
      setCheckedList(availableItems);
    }
  };

  return (
    <div>
      <p className="pb-4 font-cafe text-center leading-[140%]">
        총 <b className="text-[#FF4800]">{total}개</b>의 아이템으로 꾸몄어요
      </p>
      <div className="flex justify-between px-5 py-3.5">
        <div className="flex items-center gap-4">
          <Checkbox
            label="전체 선택"
            isChecked={isAllChecked}
            onChange={onClickAllCheck}
          />
          <p className="text-[14px] font-bold text-tight">전체 선택</p>
        </div>
        <div className="flex items-center gap-[7.4px]">
          <Apple />
          <p className="font-cafe text-[14px] text-tight">
            보유 <b>{data && data.balance}</b>
          </p>
        </div>
      </div>
    </div>
  );
}
