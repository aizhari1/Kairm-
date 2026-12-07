"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Images, House, LayoutGrid, MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { Img } from "@/components/ui/media";

export type NavLabels = {
  home: string;
  about: string;
  services: string;
  portfolio: string;
  contact: string;
  menu: string;
  close: string;
  language: string;
};

export function Nav({ locale, labels, logo }: { locale: Locale; labels: NavLabels; logo: string }) {
  const path = usePathname() ?? `/${locale}`;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const switchHref = path.replace(/^\/(ar|en)/, `/${other}`) || `/${other}`;
  const is = (h: string) => (h === `/${locale}` ? path === h : path.startsWith(h));

  const top = [
    { href: `/${locale}`, label: labels.home },
    { href: `/${locale}/about`, label: labels.about },
    { href: `/${locale}/services`, label: labels.services },
    { href: `/${locale}/portfolio`, label: labels.portfolio },
    { href: `/${locale}/contact`, label: labels.contact },
  ];

  const bottom = [
    { href: `/${locale}`, label: labels.home, Icon: House },
    { href: `/${locale}/services`, label: labels.services, Icon: LayoutGrid },
    { href: `/${locale}/portfolio`, label: labels.portfolio, Icon: Images },
    { href: `/${locale}/contact`, label: labels.contact, Icon: MessageCircle },
  ];

  return (
    <>
      {/* Centered floating pill nav — Atlas style */}
      <header className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top,0px)+12px)] z-50 flex justify-center px-3">
        <div className="pointer-events-auto flex max-w-full items-center gap-2">
          <Link
            href={`/${locale}`}
            aria-label="KARAM"
            className="glass flex h-12 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-bold tracking-wide text-ink"
          >
            {logo ? (
              <span className="relative block h-7 w-20">
                <Img src={logo} alt="KARAM" priority sizes="80px" className="object-contain object-start" />
              </span>
            ) : (
              <>
                <i className="size-2 rounded-full bg-brand" />
                KARAM
              </>
            )}
          </Link>

          <nav aria-label="Main" className="tn">
            {top.map((l) => (
              <Link key={l.href} href={l.href} aria-current={is(l.href) ? "page" : undefined} className={is(l.href) ? "act" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="glass flex h-12 items-center gap-1 rounded-full p-1.5">
            <Link
              href={switchHref}
              hrefLang={other}
              lang={other}
              className="rounded-full px-3 py-2 text-xs font-semibold tracking-wide text-muted transition hover:text-ink"
            >
              {labels.language}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="hidden items-center gap-1 rounded-full bg-brand px-4 py-2 text-xs font-bold text-ink sm:inline-flex"
            >
              {locale === "ar" ? "احجز مكالمة" : "Book a call"}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </header>

      <nav aria-label="Primary" className="bn">
        {bottom.map(({ href, label, Icon }) => (
          <Link key={href} href={href} aria-current={is(href) ? "page" : undefined} className={is(href) ? "act" : ""}>
            <Icon className="size-[22px]" aria-hidden strokeWidth={1.8} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
