import { Info } from "lucide-react";
import {
  GST_PERCENT,
  MENU_TAGLINE,
  MENU_TITLE,
  PACKAGING_FEE,
  formatRupees,
  menuImageSrcSet,
  menuItems,
} from "@/lib/menu";
import { whatsAppUrl } from "@/lib/site";
import { FoodImage } from "@/components/ui/food-image";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";

const extrasNote = `${GST_PERCENT}% GST and ${formatRupees(PACKAGING_FEE)} packaging charges per meal`;

// Phones: a small square photo beside the text. Wider screens: photo on top.
const IMAGE_SIZES = "(min-width: 1280px) 300px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 112px";

export function Menu() {
  return (
    <section id="menu" className="section-anchor bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-tomato uppercase">Menu & prices</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold text-charcoal md:text-6xl">
            {MENU_TITLE}
          </h2>
          <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-charcoal/75">{MENU_TAGLINE}</p>
          <p className="mt-5 inline-flex items-start gap-2 rounded-2xl bg-haldi px-4 py-2.5 font-semibold text-charcoal sm:items-center sm:rounded-full">
            <Info className="mt-0.5 h-5 w-5 shrink-0 sm:mt-0" aria-hidden />
            Prices are exclusive of {extrasNote}.
          </p>
        </Reveal>

        <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-5">
          {menuItems.map((item, index) => (
            <li
              key={item.id}
              className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
            >
              <Reveal delay={(index % 4) * 0.05}>
                <article className="group flex h-full gap-4 rounded-[1.6rem] border border-charcoal/10 bg-white p-3 shadow-[0_16px_40px_rgba(33,28,25,0.06)] transition duration-300 motion-safe:hover:-translate-y-1.5 sm:flex-col sm:gap-0 sm:overflow-hidden sm:p-0">
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-charcoal/10 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
                    <FoodImage
                      src={item.image}
                      srcSet={menuImageSrcSet(item.id)}
                      sizes={IMAGE_SIZES}
                      alt={item.alt}
                      width={960}
                      height={720}
                      className="h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col sm:p-5">
                    <h3 className="text-lg leading-tight font-extrabold text-charcoal sm:text-xl">{item.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-charcoal/75">{item.items}</p>

                    <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-charcoal/15 pt-3 sm:mt-4 sm:pt-4">
                      <p className="leading-none">
                        <span className="sr-only">Price: </span>
                        <span className="text-2xl font-extrabold tracking-[-0.02em] text-tomato sm:text-3xl">
                          {formatRupees(item.price)}
                        </span>
                        <span className="mt-1.5 block text-xs font-semibold text-charcoal/60">+ GST & packaging</span>
                      </p>
                      <a
                        href={whatsAppUrl(`I'd like to order the ${item.name} (${formatRupees(item.price)}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Order ${item.name} on WhatsApp`}
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-charcoal px-3.5 text-sm font-extrabold text-cream hover:bg-tomato"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        Order
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-dashed border-tomato/40 bg-white px-5 py-4 text-center text-base font-bold text-charcoal md:text-lg">
          Additional {extrasNote}.
        </p>
      </div>
    </section>
  );
}
