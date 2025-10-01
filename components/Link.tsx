import { cn } from "@/lib/utils";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import Link from "next/link";
import React from "react";

const LinkElm = ({
  children,
  href,
  className
}: {
  children: React.ReactNode;
  href: string;
  className?:string;
}) => {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center text-xl font-semibold relative w-fit border-b border-black group/link mx-3 pb-2",
        className
      )}
    >
      {children}
      <IconArrowNarrowRight className="size-6 ml-1 group-hover/link:ml-5 transition-all duration-200 ease-in-out" />
    </Link>
  );
};

export default LinkElm;
