import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { notFound as copy } from "@/lib/school";

export const metadata: Metadata = {
  title: "Page not found | Bright Future Academy",
};

export default function NotFound() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <Container>
        <Reveal trigger="load" y={24} duration={0.7} delay={0}>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div className="max-w-xl">
              <SectionLabel className="mb-6">{copy.label}</SectionLabel>
              <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy sm:text-5xl lg:text-[56px]">
                {copy.heading}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
                {copy.paragraph}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/" variant="primary" icon={null}>
                  {copy.homeLabel}
                </Button>
                <Button href="/contact" variant="outline" icon={null}>
                  {copy.contactLabel}
                </Button>
              </div>

              <nav aria-label={copy.helpfulLinksLabel} className="mt-10">
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {copy.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[44px] items-center text-sm text-slate transition-colors hover:text-[#9A6B2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 rounded-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div
              aria-hidden="true"
              className="hidden select-none font-heading text-[12rem] font-semibold leading-none text-[#F3E3BE] lg:block"
            >
              404
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
