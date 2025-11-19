import List from "./List";
import Loading from "../../../common/Loading";

import { useMultiple } from "../../../../shared/hooks/useMultiple";
import { EP_BOTTOM_SECTION_ITEMS } from "../../../../shared/constant/endpoints";
import type { IRecommend } from "../../../../shared/types/api/recommend";

interface IProps {
  recommendData: IRecommend[];
  isLoading: boolean;
}
export default function Recommend({ recommendData, isLoading }: IProps) {
  const urls = recommendData.map((section) =>
    EP_BOTTOM_SECTION_ITEMS(section.section_idx)
  );
  const { data: sectionItems } = useMultiple(urls);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      {sectionItems.length > 0 && (
        <div className="px-5 pb-10">
          {recommendData.map((section, idx) => (
            <List
              recommendData={recommendData[idx]}
              listData={sectionItems[idx]}
              key={section.section_idx}
            />
          ))}
        </div>
      )}
    </>
  );
}
