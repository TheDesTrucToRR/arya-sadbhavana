import Link from "next/link";
import { Wordmark } from "./Header";
import { addressLine, policyLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 bg-brand-800 text-ivory/90">
      <div className="zari-border" />
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Wordmark light />
          <p className="mt-4 max-w-xs text-sm leading-6 text-ivory/75">
            Handwoven Banarasi Katan Silk, Organza, Tissue and Georgette sarees — from our looms in Varanasi to
            showrooms and wardrobes across India.
          </p>
          {site.instagram && (
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs uppercase tracking-luxe text-gold-300 hover:text-gold">
              Instagram ↗
            </a>
          )}
        </div>

        <div>
          <h2 className="font-sans text-xs font-medium uppercase tracking-luxe text-gold-300">Information</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {policyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300">{l.label}</Link>
              </li>
            ))}
            <li><Link href="/enquiry" className="hover:text-gold-300">Enquiry Bag</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-medium uppercase tracking-luxe text-gold-300">Contact</h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>{addressLine}</p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a>
            </p>
            <p>
              <a href={`tel:${site.phoneTel}`} className="hover:text-gold-300">{site.phoneDisplay}</a>
            </p>
            {site.gstin && <p className="text-ivory/70">GSTIN: {site.gstin}</p>}
          </address>
        </div>
      </div>

      <div className="border-t border-gold/25">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.legalLine}</p>
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
