import { useSpring, animated } from "@react-spring/web";
import { useDrag } from "@use-gesture/react";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { useEffect } from "react";

interface IProps {
  children: ReactNode;
  setIsBottomSheetOpen: Dispatch<SetStateAction<boolean>>;
}

export default function BottomSheet({
  children,
  setIsBottomSheetOpen,
}: IProps) {
  const SHEET_HEIGHT = window.innerHeight * 0.8;
  const CLOSE_THRESHOLD = 120;

  const [{ y }, api] = useSpring(() => ({
    y: SHEET_HEIGHT,
    config: { tension: 260, friction: 30 },
  }));

  const closeSheet = () => {
    api.start({
      y: SHEET_HEIGHT,
      onResolve: () => {
        setIsBottomSheetOpen(false);
      },
    });
  };

  const bind = useDrag(
    ({ down, movement: [, my], last }) => {
      if (down) {
        api.start({ y: my > 0 ? my : 0 });
        return;
      }

      if (last) {
        if (my > CLOSE_THRESHOLD) {
          closeSheet();
        } else {
          api.start({ y: 0 });
        }
      }
    },
    { axis: "y" }
  );

  useEffect(() => {
    api.start({ y: 0 });
  }, [api]);

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <div
      onClick={closeSheet}
      className="fixed top-11 bottom-[34px] w-[375px] bg-black/50"
    >
      <animated.div
        onClick={(e) => e.stopPropagation()}
        style={{ y }}
        className="fixed bottom-[34px] left-1/2 -translate-x-1/2 w-[375px] h-[80%] bg-white rounded-t-3xl touch-none"
      >
        <div className="fixed flex justify-center items-center w-full h-8">
          <div
            {...bind()}
            className="w-[50px] h-[6.5px] bg-[#E6E7EA] rounded-full touch-none cursor-grab active:cursor-grabbing"
          />
        </div>

        <div className="pt-8 h-[calc(100%-6.5px)] overflow-y-auto">
          {children}
        </div>
      </animated.div>
    </div>
  );
}
