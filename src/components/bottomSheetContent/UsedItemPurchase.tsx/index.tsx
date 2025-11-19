import { useEffect, type Dispatch, type SetStateAction } from "react";
import useSWR from "swr";

import Item from "./Item";
import Top from "./Top";
import Bottom from "./Bottom";

import { EP_PURCHASED } from "../../../shared/constant/endpoints";
import type { IRoomItem } from "../../../shared/types/api/showroom";

interface IProps {
  itemsData: IRoomItem[];
  setIsModalOn: Dispatch<SetStateAction<boolean>>;
  checkedList: IRoomItem[];
  setCheckedList: Dispatch<SetStateAction<IRoomItem[]>>;
}

export default function UsedItemPurchase({
  itemsData,
  setIsModalOn,
  checkedList,
  setCheckedList,
}: IProps) {
  const { data: purchasedData } = useSWR(EP_PURCHASED);

  const isPurchasedItem = (item: IRoomItem) =>
    purchasedData?.some(
      (purchasedItem: { room_item_idx: number }) =>
        purchasedItem.room_item_idx === item.room_item_idx
    );

  const getAvailableItems = () =>
    itemsData.filter((item) => !isPurchasedItem(item));

  const availableCount = getAvailableItems().length;

  useEffect(() => {
    if (!purchasedData) return;
    setCheckedList(getAvailableItems());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsData, purchasedData]);

  return (
    <section className="flex flex-col justify-between pt-[30px] h-full">
      <Top
        total={itemsData.length}
        isAllChecked={availableCount === checkedList.length}
        setCheckedList={setCheckedList}
        availableItems={getAvailableItems()}
      />
      <ul className="flex flex-col gap-[30px] px-5 overflow-y-auto scrollbar-hide">
        {itemsData.map((item) => (
          <Item
            isChecked={checkedList.some(
              (checkedItem) => checkedItem.room_item_idx === item.room_item_idx
            )}
            setCheckedList={setCheckedList}
            data={item}
            isPurchased={
              purchasedData?.some(
                (purchasedItem: { room_item_idx: number }) =>
                  purchasedItem.room_item_idx === item.room_item_idx
              ) ?? false
            }
            key={item.room_item_idx}
          />
        ))}
      </ul>
      <Bottom checkedList={checkedList} setIsModalOn={setIsModalOn} />
    </section>
  );
}
