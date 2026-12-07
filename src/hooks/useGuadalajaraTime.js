import { useState, useEffect } from "react";

function formatGuadalajaraTime() {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function useGuadalajaraTime() {
  const [time, setTime] = useState(formatGuadalajaraTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatGuadalajaraTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
