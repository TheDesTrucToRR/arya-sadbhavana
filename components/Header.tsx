"use client";

import Link from "next/link";
import { useState } from "react";
import { useEnquiry } from "./EnquiryProvider";
import { navLinks, site } from "@/lib/site";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo-mark.png"
      alt="Arya — an exclusive collection by Sadbhavana"
      width={120}
      height={81}
      className={`h-10 w-auto sm:h-12 ${light ? "" : ""}`}
    />
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count, hydrated } = useEnquiry();

  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-ivory/95 backdrop-blur">
      <div className="bg-brand py-1.5 text-center text-[11px] tracking-wider text-ivory">
        Banarasi sarees direct from the looms of Varanasi · Wholesale &amp; Retail
      </div>
      <div className="container-x flex items-center justify-between py-2.5">
        <button
          className="-ml-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B4F4C" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <Link href="/" aria-label={`${site.brand} home`} onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs font-medium uppercase tracking-luxe text-brand hover:text-gold-700">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/enquiry"
          className="relative -mr-2 flex h-11 items-center gap-2 px-2 text-brand"
          aria-label={`Enquiry bag, ${hydrated ? count : 0} items`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8h12l1 12H5L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="hidden text-xs font-medium uppercase tracking-luxe sm:inline">Enquiry Bag</span>
          {hydrated && count > 0 && (
            <span className="absolute -right-0.5 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold text-brand-900">
              {count}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <nav className="border-t border-gold/30 bg-ivory md:hidden" aria-label="Mobile">
          <ul className="container-x py-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-gold/20 py-3.5 text-sm font-medium uppercase tracking-luxe text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
