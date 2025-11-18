import { type Dispatch, type SetStateAction } from "react";

import Apple from "../icon/Apple";
import CheckDisabled from "../icon/CheckDisabled";
import CheckFalse from "../icon/CheckFalse";
import CheckTrue from "../icon/CheckTrue";

import type { IRoomItem } from "../../shared/types/api/showroom";

interface IProps {
  data: IRoomItem;
  isPurchased: boolean;
  isChecked: boolean;
  setCheckedList: Dispatch<SetStateAction<IRoomItem[]>>;
}

export default function Item({
  data,
  isPurchased,
  isChecked,
  setCheckedList,
}: IProps) {
  const onClickCheckbox = () => {
    setCheckedList((prev) => {
      if (prev.some((item) => item.room_item_idx === data.room_item_idx)) {
        return prev.filter((item) => item.room_item_idx !== data.room_item_idx);
      }
      return [...prev, data];
    });
  };

  const renderCheckIcon = () => {
    if (isPurchased) return <CheckDisabled />;
    return (
      <div onClick={onClickCheckbox}>
        {isChecked ? <CheckTrue /> : <CheckFalse />}
      </div>
    );
  };

  return (
    <li className="flex items-center">
      {renderCheckIcon()}
      <div className={`flex mx-5 w-[220px] ${isPurchased && "opacity-[0.3]"}`}>
        <div className="flex justify-center items-center w-[52px] aspect-square rounded-[10px] overflow-hidden">
          <img src={data.img_thumb} alt={data.name} />
        </div>
        <div className="flex-1 pl-[18px] py-1">
          <p className="pb-[7px] text-[13px] font-medium leading-[120%] tracking-[-0.5px]">
            {data.name}
          </p>
          <div className="flex gap-[3.92px]">
            <Apple />
            <p className="font-semibold leading-[120%] tracking-[-0.5px]">
              {data.price}
            </p>
          </div>
        </div>
      </div>
      {isPurchased && (
        <div className="self-center p-1.5 pt-[5px] bg-[#999FAB] rounded-full text-[11px] text-white font-medium leading-[100%] tracking-[-0.5px]">
          보유 중
        </div>
      )}
    </li>
  );
}
