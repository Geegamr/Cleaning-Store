import { useEffect, useState } from "react";

/**
 * Prerendered HTML froze the date at build time, so start there: the first
 * client render matches the static markup, then the real clock takes over.
 */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date(__BUILD_TIME__));

  useEffect(() => {
    const refresh = () => setToday(new Date());

    refresh();
    // A tab left open overnight would otherwise keep the month it loaded with.
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, []);

  return today;
}
