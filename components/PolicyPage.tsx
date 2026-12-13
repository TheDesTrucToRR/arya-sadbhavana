import { site } from "@/lib/site";

export default function PolicyPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="container-x max-w-3xl py-10 sm:py-14">
      <p className="eyebrow">{site.brand}</p>
      <h1 className="mt-2 text-4xl">{title}</h1>
      <p className="mt-2 text-xs uppercase tracking-wider text-ink/50">Last updated: {site.policyUpdated}</p>
      {intro && <p className="mt-5 text-[15px] leading-7 text-ink/85">{intro}</p>}
      <div className="prose-policy mt-4">{children}</div>
    </article>
  );
}

export function BusinessBlock() {
  return (
    <p>
      <strong>{site.legalLine}</strong>
      <br />
      {site.address ? (
        <>
          {site.address}
          <br />
        </>
      ) : (
        <>
          {site.city}, {site.state}, {site.country}
          <br />
        </>
      )}
      {site.gstin && (
        <>
          GSTIN: {site.gstin}
          <br />
        </>
      )}
      Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      <br />
      Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
    </p>
  );
}
