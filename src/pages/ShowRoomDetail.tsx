import useSWR from "swr";
import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import { useParams } from "react-router-dom";
import { EP_BOTTOM_SECTION, EP_SHOWROOM_DETAIL } from "../api/endpoints";

function ShowRoomDetail() {
  const { id } = useParams();
  const { data: roomData } = useSWR(EP_SHOWROOM_DETAIL(id || ""));
  const { data: sectionsData } = useSWR(EP_BOTTOM_SECTION);

  return (
    <div className="w-[375px] mx-auto">
      <Nav />
      {roomData && <Room data={roomData} />}
      <div className="h-2.5 bg-[#EEF1F3]" />
      {sectionsData && <Recommend sectionData={sectionsData} />}
    </div>
  );
}

export default ShowRoomDetail;
