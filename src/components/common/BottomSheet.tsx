import { useEffect, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { useDragPosition } from "../../shared/hooks/useDragPosition";

interface IProps {
  children: ReactNode;
  isBottomSheetOpen: boolean;
  setIsBottomSheetOpen: Dispatch<SetStateAction<boolean>>;
}

export default function BottomSheet({
  children,
  setIsBottomSheetOpen,
  isBottomSheetOpen,
}: IProps) {
  const [sheetHeight, setSheetHeight] = useState(window.innerHeight * 0.8);
  const [visible, setVisible] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(false);

  const onClickDim = () => {
    setVisible(false);
    setTransitionEnabled(true);
  };

  const { translateY, onDragStart, onDragMove, onDragEnd, isDragging } =
    useDragPosition(sheetHeight, 0.4, () => setVisible(false));

  const onTransitionEnd = () => {
    if (!visible) setIsBottomSheetOpen(false);
  };

  const sheetTranslateY = visible ? translateY : sheetHeight;

  useEffect(() => {
    const originalStyle = document.body.style.overflow;

    if (isBottomSheetOpen) {
      setTransitionEnabled(true);
      requestAnimationFrame(() => setVisible(true));
      document.body.style.overflow = "hidden";
    } else {
      setVisible(false);
    }

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isBottomSheetOpen]);

  useEffect(() => {
    const handleResize = () => setSheetHeight(window.innerHeight * 0.8);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      onClick={onClickDim}
      className="fixed top-11 bottom-[34px] z-50 w-[375px] bg-black/50"
    >
      <div
        onTransitionEnd={onTransitionEnd}
        onMouseDown={onDragStart}
        onTouchStart={onDragStart}
        onMouseMove={onDragMove}
        onTouchMove={onDragMove}
        onMouseUp={onDragEnd}
        onTouchEnd={onDragEnd}
        onClick={(e) => e.stopPropagation()}
        className={`fixed left-1/2 -translate-x-1/2 bottom-0 w-[375px] h-[80%] bg-white rounded-t-3xl shadow-lg ${
          transitionEnabled && !isDragging
            ? "transition-transform duration-300 ease-out"
            : ""
        }`}
        style={{ transform: `translateY(${sheetTranslateY}px)` }}
      >
        <div className="fixed flex justify-center items-center w-full h-8">
          <div className="w-[50px] h-[6.5px] bg-[#E6E7EA] rounded-full touch-none cursor-grab active:cursor-grabbing" />
        </div>

        <div className="pt-8 h-[calc(100%-6.5px)] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
