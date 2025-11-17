import type {
  IRecommend,
  IRecommendList,
} from "../../../../../types/api/recommend";
import Item from "./Item";

interface IProps {
  sectionData: IRecommend;
  listData: IRecommendList;
}

export default function List({ sectionData, listData }: IProps) {
  return (
    <section className="pt-[45px]">
      <p className="pb-5 text-[18px] font-bold leading-[120%]">
        {sectionData.name}
      </p>
      <Item data={listData.items} />
    </section>
  );
}
