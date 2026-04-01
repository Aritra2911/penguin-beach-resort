"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const links = [
  { href: "#home", label: "Home" },
  { href: "#rooms", label: "Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#dining", label: "Dining" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" }
] as const;

export function Navbar({
  onBookNow
}: {
  onBookNow: (prefillRoom?: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = useMemo(
    () =>
      cn(
        "sticky top-0 z-40 border-b transition",
        scrolled
          ? "border-white/10 bg-white/70 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      ),
    [scrolled]
  );

  return (
    <div className={navClass}>
      <div className="container-padded">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#home"
            className="[font-family:var(--font-poppins)] text-base sm:text-lg font-semibold tracking-tight text-slate-900"
          >
            Penguin Beach Resort
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm text-slate-700">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-slate-900 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button variant="secondary" href="#rooms">
              View Rooms
            </Button>
            <Button variant="secondary" onClick={() => onBookNow()}>Book Now</Button>
          </div>

          <button
            className="lg:hidden rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm text-slate-700 backdrop-blur-md hover:bg-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-white/30 bg-white/80 backdrop-blur-xl transition-[max-height] duration-300",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="container-padded py-4">
          <div className="grid gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-slate-800 hover:bg-slate-900/5"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Button
                variant="secondary"
                className="flex-1"
                href="#rooms"
                onClick={() => setOpen(false)}
              >
                View Rooms
              </Button>
              <Button
                
                className="flex-1"
                onClick={() => {
                  setOpen(false);
                  onBookNow();
                }}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

