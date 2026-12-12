import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { firm } from "@/content/firm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact CFM: head office at Ballard Estate in Mumbai and offices in New Delhi, Chennai and Ahmedabad. +91 22 4783 6944, info@cfml.in.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const [hq, ...branches] = firm.offices;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Talk to us."
        lede="Call our Mumbai office or write to us and we will put you in touch with the right person."
        aside={
          <dl className="grid gap-8 border-t border-warm/20 pt-8 sm:grid-cols-2 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <div>
              <dt className="text-[14px] text-warm/70">Call the Mumbai office</dt>
              <dd className="mt-2">
                <a href={firm.phone.href} className="link-draw num font-display text-[1.75rem] leading-tight text-warm md:text-[2.25rem]">
                  {firm.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[14px] text-warm/70">Write to us</dt>
              <dd className="mt-2">
                <a href={`mailto:${firm.email.general}`} className="link-draw font-display text-[1.75rem] leading-tight text-warm md:text-[2.25rem]">
                  {firm.email.general}
                </a>
              </dd>
            </div>
          </dl>
        }
      />

      <Section tone="light" labelledBy="direct-h">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <h2 id="direct-h" className="font-display text-[1.6rem] font-medium">
              Head Office
            </h2>
            <address className="mt-5 text-[16px] not-italic leading-8 text-ink">
              {firm.legalName}
              <br />
              {hq.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>

            <dl className="mt-8 border-t border-line text-[15px]">
              <div className="border-b border-line py-4">
                <dt className="text-grey">Telephone</dt>
                <dd className="num mt-1 font-display text-[1.15rem]">
                  <a href={firm.phone.href} className="transition-colors hover:text-brand">
                    {firm.phone.display}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-grey">General enquiries</dt>
                <dd className="mt-1 font-display text-[1.15rem]">
                  <a href={`mailto:${firm.email.general}`} className="transition-colors hover:text-brand">
                    {firm.email.general}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="text-grey">Careers</dt>
                <dd className="mt-1 font-display text-[1.15rem]">
                  <a href={`mailto:${firm.email.careers}`} className="transition-colors hover:text-brand">
                    {firm.email.careers}
                  </a>
                </dd>
              </div>
            </dl>

            <h3 className="label mt-10 text-brand">Office hours</h3>
            <dl className="mt-4 border-t border-line text-[15px]">
              {firm.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-b border-line py-3">
                  <dt className="text-grey">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-[14.5px] leading-[1.75] text-grey">
              Investor complaints relating to our merchant banking activities should follow the{" "}
              <Link href="/regulatory#grievances" className="text-brand-deep underline underline-offset-4">
                grievance redressal process
              </Link>
              .
            </p>
          </div>

          <div className="lg:border-l lg:border-line lg:pl-16">
            <h2 className="font-display text-[1.6rem] font-medium">Send Us a Message</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark" labelledBy="offices-h">
        <SectionHeading id="offices-h" dark title="Our Offices" />
        <div className="mt-10 grid gap-px bg-line-dark sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {[hq, ...branches].map((o, i) => (
            <div key={o.city} style={{ ["--i" as string]: i }} className="reveal bg-deep py-7 sm:pr-6 md:py-9 lg:px-7 lg:first:pl-0">
              <p className="font-display text-[13px] text-brand-light">{o.role}</p>
              <h3 className="mt-3 font-display text-[1.4rem]">{o.city}</h3>
              <address className="mt-4 text-[14.5px] leading-7 not-italic text-warm/70">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              {"phone" in o && o.phone ? (
                <a href={o.phone.href} className="link-draw mt-2 inline-flex min-h-11 items-center text-[14.5px] text-warm/85">
                  {o.phone.display}
                </a>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-warm/60">
          We also have representatives in {firm.representatives.slice(0, -1).join(", ")} and{" "}
          {firm.representatives[firm.representatives.length - 1]}.
        </p>
      </Section>
    </>
  );
}
