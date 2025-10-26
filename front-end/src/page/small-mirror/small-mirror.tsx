import type React from "react";
import Time from "../../component/time";
import { useEffect, useState } from "react";
import { getBattery } from "../../util/battery";

const SmallMirror: React.FC = () => {
  const [battery, setBattery] = useState<BatteryManager | null>(null);
  useEffect(() => {
    getBattery().then((battery) => {
      setBattery(battery);
    });
  }, []);
  return (
    <div className="bg-black text-white h-screen w-screen flex items-center justify-center text-9xl">
      <Time />
      {battery && (
        <div className="absolute bottom-50 right-50 text-2xl ">
          Battery Level: {(battery.level * 100).toFixed(0)}%
        </div>
      )}
    </div>
  );
};

export default SmallMirror;
