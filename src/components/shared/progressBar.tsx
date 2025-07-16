"use client";

import React, { useEffect } from "react";
import NextTopLoader from "nextjs-progressbar";
import NProgress from "nprogress";
import { usePathname } from "next/navigation";

export const ProgressBar = () => {
  return (
    <div style={{ zIndex: 9999 }}>
      <NextTopLoader color=" #f9a723" height={3} showOnShallow={true} />
    </div>
  );
};

export const RouteProgress = () => {
  const pathname = usePathname();

  useEffect(() => {
    NProgress.start();
    // ensure we give the browser a tick to start rendering
    const timer = setTimeout(() => NProgress.done(), 300);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};
