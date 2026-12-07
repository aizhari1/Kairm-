import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { t } from "@/lib/i18n/ui";
import { asObject, bi, s } from "@/lib/data";

export function Footer({ locale, settings }: { locale: Locale; settings: Record<string, Record<string, unknown>> }) {
  const ui = t(locale);
  const f = asObject(settings["footer.content"]);
  const email = s(asObject(settings["contact.email"]).value);
  const phone = s(asObject(settings["contact.phone"]).value);
  const address = bi(asObject(settings["contact.address"]).address, locale);
  const social = Object.entries(asObject(settings["social.links"])).filter(([, v]) => s(v));
  const about = bi(f.about, locale);
  const copy = bi(f.copyright, locale);

  return (
    <footer className="has-bn mt-10 rounded-t-[40px] border-t border-black/5 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-bold tracking-tight">
            KARAM <span className="text-muted">كرم</span>
          </p>
          {about && <p className="mt-4 max-w-sm text-muted">{about}</p>}
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-3 text-muted">
            {[
              ["", ui.home],
              ["/about", ui.about],
              ["/services", ui.services],
              ["/portfolio", ui.portfolio],
              ["/contact", ui.contact],
              ["/privacy", ui.privacy],
            ].map(([h, l]) => (
              <li key={h}>
                <Link href={`/${locale}${h}`} className="transition hover:text-ink">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 text-muted">
          {email && (
            <p className="flex items-center gap-2">
              <Mail className="size-4" aria-hidden />
              <a href={`mailto:${email}`} className="transition hover:text-ink" dir="ltr">
                {email}
              </a>
            </p>
          )}
          {phone && (
            <p className="flex items-center gap-2">
              <Phone className="size-4" aria-hidden />
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition hover:text-ink" dir="ltr">
                {phone}
              </a>
            </p>
          )}
          {address && (
            <p className="flex items-start gap-2">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
              {address}
            </p>
          )}
          {social.length > 0 && (
            <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
              {social.map(([k, v]) => (
                <li key={k}>
                  <a href={s(v)} target="_blank" rel="noopener noreferrer" className="capitalize transition hover:text-ink">
                    {k}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {copy && <p className="border-t border-black/5 px-5 py-5 text-center text-sm text-muted">{copy}</p>}
      <p className="pb-8 text-center font-display text-[clamp(3rem,18vw,9rem)] font-bold leading-none tracking-tighter text-black/[0.06]">
        karam
      </p>
    </footer>
  );
}
