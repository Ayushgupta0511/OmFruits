import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/logo-sm.webp";

export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center"
      aria-label="Om Fruits, home"
    >
      <Image
        src={logo}
        alt="Om Fruits: fresh, healthy, natural"
        preload
        quality={75}
        sizes="80px"
        className="h-14 w-auto transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-3 group-hover:scale-105"
      />
    </Link>
  );
}
