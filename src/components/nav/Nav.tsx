import { useEffect, useState } from "react";
import Back from "../icon/Back";

export default function Nav() {
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed pt-3.5 pl-5 w-full h-[50px] transition-colors duration-300 ${
        isTop ? "bg-transparent" : "bg-white"
      }`}
    >
      <button className="cursor-pointer">
        <Back
          className="transition-[fill] duration-[3s]"
          fill={isTop ? "#fff" : "#000"}
        />
      </button>
    </nav>
  );
}
