"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const about = usePathname() === "/about";
  return (
    <header className="mast">
      <Link href="/" aria-label="Khanakorn home" className="mark">
        <span>K</span>
        <span>K</span>
      </Link>
      <nav aria-label="Main">
        <Link href="/" aria-current={!about ? "page" : undefined}>
          Home
        </Link>
        <Link href="/about" aria-current={about ? "page" : undefined}>
          About
        </Link>
        <Link href="/#Projects">Projects</Link>
        <Link href="/#Experience">Experience</Link>
      </nav>
    </header>
  );
}
