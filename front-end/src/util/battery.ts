export const getBattery = async (): Promise<BatteryManager | null> => {
  if (!navigator.getBattery) {
    return null;
  }
  const battery = await navigator.getBattery();
  return battery;
};
