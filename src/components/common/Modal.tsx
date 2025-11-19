import { useEffect, useState, type ReactNode } from "react";

interface IProps {
  children: ReactNode;
}
export default function Modal({ children }: IProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="fixed top-11 z-50 bg-black/50 w-[375px] h-full">
      <section
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 p-[30px] pt-[38px] bg-white rounded-[26px] transition duration-300 ease-out ${
          visible
            ? "-translate-y-1/2 opacity-100"
            : "translate-y-[50px] opacity-0"
        }`}
      >
        {children}
      </section>
    </div>
  );
}
