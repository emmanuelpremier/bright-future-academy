import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import AuthHeader from "@/components/auth/AuthHeader";
import LoginForm from "@/components/auth/LoginForm";
import { portal } from "@/lib/school";

export const metadata: Metadata = {
  title: portal.metaTitle,
  description: portal.metaDescription,
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="min-h-dvh bg-sand">
      <AuthHeader />

      <div className="flex justify-center px-4 py-12 sm:py-20">
        <div className="w-full max-w-md">
          <Reveal y={24} duration={0.7}>
            <div className="w-full rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
              <h1 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-navy">
                {portal.heading}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {portal.subtitle}
              </p>
              <LoginForm />
            </div>
          </Reveal>

          <p className="mt-6 text-center text-xs leading-relaxed text-slate">
            {portal.troublePrefix}{" "}
            <Link
              href="/contact"
              className="text-gold underline underline-offset-4 transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 rounded-sm"
            >
              {portal.troubleLink}
            </Link>{" "}
            {portal.troubleSuffix}
          </p>
        </div>
      </div>
    </div>
  );
}
