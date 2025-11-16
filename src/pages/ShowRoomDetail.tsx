import useSWR from "swr";
import Nav from "../components/nav/Nav";
import Recommend from "../components/showRoom/detail/Recommend";
import Room from "../components/showRoom/detail/Room";
import { useParams } from "react-router-dom";

function ShowRoomDetail() {
  const { id } = useParams();
  const { data } = useSWR(`/api/showroom/${id}`);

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
