import { useEffect, useState } from "react";
import Back from "../icon/Back";
import { useNavigate } from "react-router-dom";

export default function Nav() {
  const navigate = useNavigate();
  const [isTop, setIsTop] = useState(true);

  const onClickGoBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-11 pt-3.5 pl-5 w-[375px] h-[50px] z-10 transition-colors duration-300 ${
        isTop ? "bg-transparent" : "bg-white"
      }`}
    >
      <button onClick={onClickGoBack} className="cursor-pointer">
        <Back
          className="transition-[fill] duration-[3s]"
          fill={isTop ? "#fff" : "#000"}
        />
      </button>
    </nav>
  );
}
