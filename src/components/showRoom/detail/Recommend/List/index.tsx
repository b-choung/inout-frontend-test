import Item from "./Item";
import type {
  IRecommend,
  IRecommendList,
} from "../../../../../shared/types/api/recommend";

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
