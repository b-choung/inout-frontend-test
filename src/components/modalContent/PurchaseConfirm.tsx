import type { Dispatch, SetStateAction } from "react";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";
import toast from "react-hot-toast";

import Button from "../common/Button";

import { purchaseItems } from "../../api/post/purchase";
import type { IRoomItem } from "../../shared/types/api/showroom";
import {
  EP_ITEM_PURCHASE,
  EP_POINT,
  EP_PURCHASED,
} from "../../shared/constant/endpoints";
import pay from "../../assets/img/pay.webp";

interface IProps {
  setIsModalOn: Dispatch<SetStateAction<boolean>>;
  checkedList: IRoomItem[];
}

type PurchasePayload = { items: number[] };

export default function PurchaseConfirm({ setIsModalOn, checkedList }: IProps) {
  const { trigger } = useSWRMutation(
    EP_ITEM_PURCHASE,
    (_url, { arg }: { arg: PurchasePayload }) => purchaseItems(arg)
  );

  const onClickPurchase = async () => {
    try {
      await trigger({
        items: checkedList.map((item) => item.room_item_idx),
      });
      toast.success("상품 구매를 완료했어요");
      mutate(EP_POINT);
      mutate(EP_PURCHASED);
    } catch (err) {
      if (
        err &&
        typeof err === "object" &&
        "status" in err &&
        "message" in err
      ) {
        const { status, message } = err as { status: number; message: string };
        if (status === 400 && message === "사과가 충분하지 않습니다.") {
          toast.success("사과가 부족해서 구매할 수 없어요");
        }
      }
    } finally {
      setIsModalOn(false);
    }
  };

  const onClickCancel = () => {
    setIsModalOn(false);
  };

  const totalPrice = checkedList.reduce((acc, crr) => acc + crr.price, 0);

  return (
    <section>
      <p className="text-center font-cafe text-[20px]">
        사과 <b className="text-[#FF4800]">{totalPrice}개</b>로<br />
        구매하시겠어요?
      </p>
      <div className="mt-2 mb-5 mx-auto w-[235px] h-40">
        <img src={pay} alt="" role="presentation" />
      </div>
      <div className="flex gap-1.5 mb-[19px]">
        <Button
          onClick={onClickCancel}
          variant="secondary"
          width={76}
          height={50}
          className="font-cafe text-[14px] leading-[120%] tracking-[-0.5px]"
        >
          아니오
        </Button>
        <Button
          onClick={onClickPurchase}
          className="font-cafe text-[14px] leading-[120%] tracking-[-0.5px]"
        >
          네 좋아요!
        </Button>
      </div>
      <p className="text-center text-[13px] text-[#6D727B] font-medium leading-[120%] tracking-[-0.5px]">
        구매한 아이템으로 꾸민 방은 저장 가능!
      </p>
    </section>
  );
}
