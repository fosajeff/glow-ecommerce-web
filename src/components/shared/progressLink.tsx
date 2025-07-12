"use client";

import Link, { LinkProps } from "next/link";
import NProgress from "nprogress";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";

type Props = LinkProps & { children: ReactNode } & { style?: any };

export default function ProgressLink({ children, ...props }: Props) {
  const pathname = usePathname();

  /* 1️⃣ stop the bar when the new route is in place */
  useEffect(() => {
    NProgress.done();
  }, [pathname]);

  return (
    <Link
      {...props}
      onClick={(e) => {
        /* 2️⃣ start the bar immediately on click */
        NProgress.start();
        props.onClick?.(e); // preserve any existing handler
      }}
    >
      {children}
    </Link>
  );
}
