import type { Dispatch, SetStateAction } from "react";
import Button from "../common/Button";
import Apple from "../icon/Apple";

interface IProps {
  setIsModalOn: Dispatch<SetStateAction<boolean>>;
}

export default function Bottom({ setIsModalOn }: IProps) {
  const onClickPurchase = () => {
    setIsModalOn(true);
  };

  return (
    <div className="flex justify-between items-center p-3 pl-5">
      <div className="flex gap-[10.26px]">
        <p className="text-[15px] font-bold">합계</p>
        <div className="flex items-center gap-[8.27px]">
          <Apple width={22} height={22} />
          <p className="text-[18px] font-bold leading-[120%] tracking-[-0.5px]">
            410
          </p>
        </div>
      </div>
      <Button
        onClick={onClickPurchase}
        className="text-[15px] font-medium leading-[100%] tracking-[-0.615px]"
      >
        구매하기
      </Button>
    </div>
  );
}
