import { useEffect, type ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export default function Dim({ children }: IProps) {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <div className="fixed top-11 bottom-[34px] w-[375px] bg-black/50">
      {children}
    </div>
  );
}
