"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { IoMdClose } from "react-icons/io";
import { TfiMenu } from "react-icons/tfi";
import ThemeSwitcher from "./ThemeSwitcher";

const items = [
  { href: "/crose", label: "Cross" },
  { href: "/F2L", label: "F2L" },
  { href: "/OLL", label: "OLL" },
  { href: "/PLL", label: "PLL" },
  { href: "/movement", label: "Movement" },
  { href: "/fingering", label: "Fingering" },
  { href: "/scramble", label: "Scramble" },
];

const Navbar = () => {
  const pathname = usePathname();
  // Remembering the path the menu was opened on closes it on any navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpenOn(null);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !open) return;
    close();
    toggleRef.current?.focus();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50" onKeyDown={onKeyDown}>
      {open && (
        <div className="fixed inset-0 bg-black/50 lg:hidden" onClick={close} aria-hidden />
      )}

      <nav aria-label="Main" className="relative border-b border-line bg-surface px-4">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          <Link href="/" className="whitespace-nowrap text-lg font-bold text-fg sm:text-xl">
            Rubik CFOP
          </Link>

          <div className="flex items-center gap-2 lg:gap-6">
            {/* Desktop Menu */}
            <ul className="hidden items-center gap-x-1 text-sm lg:flex">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="rounded-md px-3 py-2 text-muted transition-colors hover:text-fg aria-[current=page]:bg-inset aria-[current=page]:font-medium aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ThemeSwitcher />

            {/* Mobile Toggle */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpenOn(open ? null : pathname)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-fg hover:bg-inset lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <IoMdClose aria-hidden /> : <TfiMenu aria-hidden className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <ul
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-surface p-3 shadow-raised lg:hidden"
        >
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block rounded-lg px-4 py-3 text-fg transition-colors hover:bg-inset aria-[current=page]:bg-inset aria-[current=page]:font-medium aria-[current=page]:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
