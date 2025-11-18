import type { Dispatch, SetStateAction } from "react";

import Arrow from "../../../icon/Arrow";
import type { IRoomItem } from "../../../../shared/types/api/showroom";

interface IProps {
  items: IRoomItem[];
  setIsBottomSheetOpen: Dispatch<SetStateAction<boolean>>;
}
export default function UsedItems({ items, setIsBottomSheetOpen }: IProps) {
  const showItems = items.slice(0, 5);
  const remains = items.length - 5;

  const onClickUsedItem = () => {
    setIsBottomSheetOpen(true);
  };

  return (
    <section
      onClick={onClickUsedItem}
      className="flex mb-[45px] pl-3 cursor-pointer"
    >
      <ul className="flex gap-1.5">
        {showItems.map((item, idx) => (
          <li
            className={`w-[52px] aspect-square rounded-[5.714px] overflow-hidden ${
              idx === 4 && remains > 0 && "relative"
            }`}
            key={item.room_item_idx}
          >
            <img src={item.img_thumb} alt={item.name} />
            {idx === 4 && remains > 0 && (
              <div className="absolute top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center text-white font-semibold">
                +{remains}
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center w-full">
        <p className="pr-[5px] text-[#999FAB] text-[14px]">전체</p>
        <Arrow />
      </div>
    </section>
  );
}
