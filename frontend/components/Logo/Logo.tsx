import Link from "next/link";
import React from "react";
import { cn } from "../../lib/utils";

const Logo = ({
  fontSize = "text-2x1",
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  iconSize = 20,
}: {
  fontSize?: string;
  iconSize?: number;
}) => {
  return (
    <Link href="/" className={cn("inline-block text-2xl font-bold", fontSize)}>
      Talent Bridge
    </Link>
  );
};

export default Logo;
