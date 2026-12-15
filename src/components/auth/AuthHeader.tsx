import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { portal } from "@/lib/school";

export default function AuthHeader() {
  return (
    <header className="border-b border-navy/12 bg-cream">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy sm:h-10 sm:w-10">
              <span className="font-heading text-base text-white sm:text-lg">B</span>
            </div>
            <div className="leading-tight">
              <div className="whitespace-nowrap font-heading text-base text-navy sm:text-lg">
                Bright Future
              </div>
              <div className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.3em] text-gold sm:text-[10px]">
                ACADEMY
              </div>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm text-sm text-slate transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{portal.backToHome}</span>
          </Link>
        </div>
      </Container>
    </header>
  );
}
