import Button from "../common/Button";
import pay from "../../assets/img/pay.webp";

export default function PurchaseConfirm() {
  return (
    <section>
      <p className="text-center font-cafe text-[20px]">
        사과 <b className="text-[#FF4800]">410개</b>로<br />
        구매하시겠어요?
      </p>
      <div className="mt-2 mb-5 mx-auto w-[235px] h-40">
        <img src={pay} alt="" role="presentation" />
      </div>
      <div className="flex gap-1.5 mb-[19px]">
        <Button
          variant="secondary"
          width={76}
          height={50}
          className="font-cafe text-[14px] leading-[120%] tracking-[-0.5px]"
        >
          아니오
        </Button>
        <Button className="font-cafe text-[14px] leading-[120%] tracking-[-0.5px]">
          네 좋아요!
        </Button>
      </div>
      <p className="text-center text-[13px] font-medium leading-[120%] tracking-[-0.5px]">
        구매한 아이템으로 꾸민 방은 저장 가능!
      </p>
    </section>
  );
}
