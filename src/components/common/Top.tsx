import { useState, useEffect } from "react";

import MSign from "../icon/MSign";
import Wifi from "../icon/Wifi";
import Battery from "../icon/Battery";
import Reset from "../Reset";

export default function Top() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      setTime(`${hours}:${minutes}`);
    };

    updateTime();

    const now = new Date();
    const seconds = now.getSeconds();
    const msUntilNextMinute = (60 - seconds) * 1000;

    const timeoutId = setTimeout(() => {
      updateTime();

      const intervalId = setInterval(updateTime, 60 * 1000);
      (window as any).digitalClockIntervalId = intervalId;
    }, msUntilNextMinute);

    return () => {
      clearTimeout(timeoutId);
      clearInterval((window as any).digitalClockIntervalId);
    };
  }, []);

  return (
    <div className="fixed top-0 z-10 flex justify-between items-center pl-[34.45px] pr-[14.7px] bg-white w-[375px] h-11">
      <div className="flex items-center gap-1">
        <Reset />
        <div className="font-noto font-bold">{time}</div>
      </div>
      <div className="flex gap-[5px]">
        <MSign />
        <Wifi />
        <Battery />
      </div>
    </div>
  );
}
