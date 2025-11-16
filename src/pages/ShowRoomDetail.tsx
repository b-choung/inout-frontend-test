import useSWR from "swr";
import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import { useParams } from "react-router-dom";
import { EP_SHOWROOM_DETAIL } from "../api/endpoints";

function ShowRoomDetail() {
  const { id } = useParams();
  const { data } = useSWR(EP_SHOWROOM_DETAIL(id || ""));

  return (
    <div className="w-[375px] mx-auto">
      <Nav />
      {data && <Room data={data} />}
      <div className="h-2.5 bg-[#EEF1F3]" />
      <Recommend />
    </div>
  );
}

export default ShowRoomDetail;
