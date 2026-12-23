import { ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/catalog';
import { PriceMode } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onShopNow: (mode: PriceMode) => void;
  onScrollToWholesale: () => void;
}

export function Hero({ onShopNow, onScrollToWholesale }: HeroProps) {
  return (
    <section className="bg-zinc-950 text-white">
      <div className="relative mx-auto max-w-[1600px] min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden">
        {/* Campaign photograph */}
        <div className="absolute inset-0">
          <ResilientImage
            src={STUDIO_IMAGES.hero}
            alt="Two stylish Indian male fashion models wearing METRO MART tailored black blazer and crimson overshirt"
            className="h-full w-full"
            objectPosition="object-[72%_20%] sm:object-[78%_20%] lg:object-center"
            loading="eager"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"
            aria-hidden="true"
          />
        </div>

        {/* Left focal headline container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-red-500 mb-4">
              Wholesale & Retail Menswear
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
              Men&apos;s Fashion.
              <br />
              Wholesale Prices.
              <br />
              <span className="text-red-500">Best Quality.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-zinc-200">
              Factory-direct readymade shirts, heavyweight tees, denim, cargos, outerwear, and
              festive ethnic sets crafted for modern Indian men and high-margin retail counters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onShopNow('retail')}
                className="inline-flex items-center gap-2 bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-700 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onShopNow('wholesale')}
                className="inline-flex items-center gap-2 border border-white/40 bg-black/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white hover:text-zinc-950 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Wholesale Rates</span>
              </button>
              <button
                type="button"
                onClick={onScrollToWholesale}
                className="px-2 py-3 text-sm font-medium text-zinc-200 underline underline-offset-4 transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                Bulk Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column wholesale advantage strip below hero */}
      <div className="border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-zinc-800 sm:divide-y-0 sm:grid-cols-4 sm:divide-x px-4 sm:px-6 lg:px-8">
          <div className="py-5 pr-4 sm:px-5 sm:first:pl-0">
            <p className="font-display text-lg font-semibold text-white tabular-nums">35% – 48% Off</p>
            <p className="mt-0.5 text-xs text-zinc-400">Direct wholesale margin vs MRP</p>
          </div>
          <div className="py-5 pl-4 sm:px-5">
            <p className="font-display text-lg font-semibold text-white tabular-nums">12 Categories</p>
            <p className="mt-0.5 text-xs text-zinc-400">Shirts, denim, ethnic & lots</p>
          </div>
          <div className="py-5 pr-4 sm:px-5">
            <p className="font-display text-lg font-semibold text-white">Sizes S – XXL</p>
            <p className="mt-0.5 text-xs text-zinc-400">Balanced pre-graded sets</p>
          </div>
          <div className="py-5 pl-4 sm:px-5 sm:last:pr-0">
            <p className="font-display text-lg font-semibold text-white">UPI &amp; COD</p>
            <p className="mt-0.5 text-xs text-zinc-400">Pan-India dispatch in 48 hrs</p>
          </div>
        </div>
      </div>
    </section>
  );
}
