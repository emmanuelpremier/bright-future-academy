import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { contact, school } from "@/lib/school";

export const metadata: Metadata = {
  title: "Contact | Bright Future Academy",
  description:
    "Contact Bright Future Academy in Lekki, Lagos: address, phone numbers, email, office hours and a message form. The front office replies within one working day during term time.",
};

const phoneLinkClass =
  "block py-2 leading-6 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 sm:py-0";
const emailLinkClass =
  "text-[13px] font-medium leading-6 tracking-tight text-navy transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 [overflow-wrap:anywhere] xl:whitespace-nowrap xl:[overflow-wrap:normal]";

export default function ContactPage() {
  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="border-b border-border bg-sand pb-16 pt-20 lg:pb-24 lg:pt-28"
      >
        <Container>
          <Reveal fade duration={0.8}>
            <SectionLabel className="mb-6">{contact.label}</SectionLabel>
            <h1
              id="contact-heading"
              className="max-w-3xl font-heading text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy sm:text-5xl lg:text-[56px]"
            >
              {contact.headingTop}{" "}
              <br className="hidden sm:block" />
              {contact.headingBottom}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
              {contact.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      <section
        aria-labelledby="contact-details-heading"
        className="bg-cream pt-16 lg:pt-24"
      >
        <Container>
          <h2 id="contact-details-heading" className="sr-only">
            {contact.detailsHeading}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <Reveal delay={0} duration={0.7} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-white px-6 py-7">
                <span className="flex size-11 items-center justify-center rounded-lg bg-tan">
                  <MapPin size={20} aria-hidden="true" className="text-gold" />
                </span>
                <h3 className="mt-5 font-heading text-base font-medium tracking-[-0.02em] text-navy">
                  {contact.cards.visitTitle}
                </h3>
                <div className="mt-3 space-y-1 text-sm font-medium text-navy leading-6 [overflow-wrap:anywhere]">
                  {school.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate">
                  {contact.cards.visitNote}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08} duration={0.7} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-white px-6 py-7">
                <span className="flex size-11 items-center justify-center rounded-lg bg-tan">
                  <Phone size={20} aria-hidden="true" className="text-gold" />
                </span>
                <h3 className="mt-5 font-heading text-base font-medium tracking-[-0.02em] text-navy">
                  {contact.cards.callTitle}
                </h3>
                <div className="mt-3 space-y-1 text-sm font-medium text-navy leading-6 [overflow-wrap:anywhere]">
                  {school.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className={phoneLinkClass}
                    >
                      {phone}
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate">
                  {contact.cards.callNote}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.16} duration={0.7} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-white px-6 py-7">
                <span className="flex size-11 items-center justify-center rounded-lg bg-tan">
                  <Mail size={20} aria-hidden="true" className="text-gold" />
                </span>
                <h3 className="mt-5 font-heading text-base font-medium tracking-[-0.02em] text-navy">
                  {contact.cards.emailTitle}
                </h3>
                <div className="mt-3 text-sm font-medium text-navy leading-6 [overflow-wrap:anywhere]">
                  <a href={`mailto:${school.email}`} className={emailLinkClass}>
                    {school.email}
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate">
                  {contact.cards.emailNote}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.24} duration={0.7} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-white px-6 py-7">
                <span className="flex size-11 items-center justify-center rounded-lg bg-tan">
                  <Clock size={20} aria-hidden="true" className="text-gold" />
                </span>
                <h3 className="mt-5 font-heading text-base font-medium tracking-[-0.02em] text-navy">
                  {contact.cards.hoursTitle}
                </h3>
                <div className="mt-3 space-y-1 text-sm font-medium text-navy leading-6 [overflow-wrap:anywhere]">
                  <span className="block">{school.hours}</span>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate">
                  {contact.cards.hoursNote}
                </p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="contact-form-title"
        className="bg-cream pb-24 pt-16 sm:pb-32 lg:pt-24"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal fade duration={0.8} className="grid h-full">
              <ContactForm />
            </Reveal>

            <Reveal
              fade
              delay={0.1}
              duration={0.8}
              className="flex flex-col gap-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-cream">
                <Image
                  src="/images/campus-palms.jpg"
                  alt="Campus view with palm trees lining the main drive"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex shrink-0 items-start gap-3 rounded-2xl border border-[#D8C8A7] bg-[#F3E6C4] p-5 sm:p-6">
                <ShieldCheck
                  size={20}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <p className="text-sm leading-relaxed text-slate">{contact.tour}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
