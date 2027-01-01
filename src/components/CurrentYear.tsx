"use client";

import { useEffect, useState } from "react";

export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;

    const updateYear = () => {
      const currentYear = new Date().getFullYear();
      setYear(currentYear);

      const nextYear = new Date(currentYear + 1, 0, 1);
      timer = window.setTimeout(updateYear, nextYear.getTime() - Date.now() + 1000);
    };

    updateYear();

    return () => window.clearTimeout(timer);
  }, []);

  return <span>{year ?? ""}</span>;
}
