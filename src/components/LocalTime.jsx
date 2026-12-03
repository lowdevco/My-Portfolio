import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const subscribe = (cb) => {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
};
const getSnapshot = () => fmt.format(new Date());
const getServerSnapshot = () => "--:--";

export default function LocalTime() {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <time>{now} IST</time>;
}
