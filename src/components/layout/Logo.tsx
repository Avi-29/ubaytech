import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import logo from "../../../public/logo.png";

export function Logo({ dark, className, priority }: { dark?: boolean; className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="Ubaytech Solution, home" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={logo}
        alt="Ubaytech Solution"
        priority={priority}
        sizes="140px"
        className={cn("h-8 w-auto sm:h-9", dark && "logo-on-dark")}
      />
    </Link>
  );
}
