import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import ShowRoomDetail from "../pages/ShowRoomDetail";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/showRoom/:id" element={<ShowRoomDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
