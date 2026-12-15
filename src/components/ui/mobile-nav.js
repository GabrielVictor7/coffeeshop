"use client";

import { useState } from "react";
import Link from "next/link";
import { IconMenu, IconX } from "@/components/ui/icons";

export function MobileNav({ links, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-coffee-800 transition hover:bg-coffee-100"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
      </button>
      {open && (
        <div id="mobile-menu" className="absolute left-0 right-0 top-full border-b border-cream-300 bg-cream-50/98 px-4 pb-6 pt-4 shadow-soft backdrop-blur">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-sm font-medium text-coffee-800 transition hover:bg-coffee-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {children ? <div className="mt-4 border-t border-cream-300 pt-4">{children}</div> : null}
        </div>
      )}
    </div>
  );
}
