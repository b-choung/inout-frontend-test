import type { Dispatch, SetStateAction } from "react";
import Button from "../common/Button";
import Apple from "../icon/Apple";

import type { IRoomItem } from "../../shared/types/api/showroom";

interface IProps {
  setIsModalOn: Dispatch<SetStateAction<boolean>>;
  checkedList: IRoomItem[];
}

export default function Bottom({ setIsModalOn, checkedList }: IProps) {
  const onClickPurchase = () => {
    setIsModalOn(true);
  };

  const totalPrice = checkedList.reduce((acc, crr) => acc + crr.price, 0);

  return (
    <div className="flex justify-between items-center p-3 pl-5">
      <div className="flex gap-[10.26px]">
        <p className="text-[15px] font-bold">합계</p>
        <div className="flex items-center gap-[8.27px]">
          <Apple width={22} height={22} />
          <p className="text-[18px] font-bold leading-[120%] tracking-[-0.5px]">
            {totalPrice}
          </p>
        </div>
      </div>
      <Button
        onClick={onClickPurchase}
        disabled={checkedList.length === 0}
        className="text-[15px] font-medium leading-[100%] tracking-[-0.615px]"
      >
        구매하기
      </Button>
    </div>
  );
}
