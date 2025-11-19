import type { ReactNode } from "react";
import Top from "./Top";
import Bottom from "./Bottom";

interface IProps {
  children: ReactNode;
}

export default function Layout({ children }: IProps) {
  return (
    <div className="relative pt-11 pb-[34px] w-[375px] mx-auto shadow-2xl">
      <Top />
      {children}
      <Bottom />
    </div>
  );
}
