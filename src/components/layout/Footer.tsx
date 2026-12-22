import {
  ADDRESS_LINE,
  EMAIL,
  FOOTER_LINKS,
  LOCATION_LINE,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL_LINKS,
  whatsAppUrl,
} from "@/lib/site";
import { SocialIcon, WhatsAppIcon } from "@/components/ui/icons";
import { EmailText } from "@/components/ui/email-text";
import { LOGO_SRC } from "@/lib/media";

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-8 md:py-16 lg:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <img src={LOGO_SRC} alt="Dabba Desi" width={863} height={564} className="h-24 w-auto object-contain sm:h-28" />
          <p className="mt-4 max-w-sm text-base leading-relaxed text-cream/80">
            Homemade North Indian tiffin and meals from Church Street, Bengaluru. Good food for everyday hunger and bigger gatherings.
          </p>
          <ul className="mt-5 flex gap-3">
            {SOCIAL_LINKS.filter((link) => link.url !== "").map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Queen's Restaurant on ${link.label}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-haldi hover:text-charcoal"
                >
                  <SocialIcon name={link.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xl font-semibold text-haldi">Explore</h2>
          <ul className="mt-4 space-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-cream/85 hover:text-haldi">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xl font-semibold text-haldi">Visit & order</h2>
          <address className="mt-4 space-y-2 text-cream/85 not-italic">
            <p>Dabba Desi</p>
            <p>{LOCATION_LINE}</p>
            <p>{ADDRESS_LINE}</p>
            <p>
              <a href={PHONE_TEL} className="hover:text-haldi">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p>
              <a href={`mailto:${EMAIL}`} className="hover:text-haldi">
                <EmailText email={EMAIL} />
              </a>
            </p>
          </address>
          <a
            href={whatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-haldi px-5 font-extrabold text-charcoal"
          >
            <WhatsAppIcon />
            WhatsApp Dabba Desi
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-5 pb-24 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:px-8 md:pb-20">
          <p className="text-center text-sm text-cream/60 md:text-left">© {new Date().getFullYear()} All rights reserved.</p>
          <p className="text-center text-lg font-extrabold text-cream">Dabba Desi</p>
          <p className="text-center text-sm text-cream/60 md:text-right">
            Designed and Maintained by{" "}
            <a href="https://webnxt.co/" target="_blank" rel="noopener noreferrer" className="font-semibold text-haldi hover:text-white">
              WebNxt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
