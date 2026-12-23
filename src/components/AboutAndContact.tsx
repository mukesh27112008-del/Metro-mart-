import { Clock, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/catalog';
import {
  buildWhatsAppLink,
  STORE_EMAIL,
  STORE_PHONE_DISPLAY,
  STORE_UPI_ID,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function AboutAndContact() {
  const whatsappLink = buildWhatsAppLink(
    "Hello METRO MART! I'd like help placing a men's garment order.",
  );

  return (
    <>
      {/* About Metro Mart */}
      <section id="about" className="bg-zinc-50 border-t border-zinc-200 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden border border-zinc-200 bg-white">
              <ResilientImage
                src={STUDIO_IMAGES.jacketsHoodies}
                alt="METRO MART outerwear quality craftsmanship"
                className="h-full min-h-[340px] w-full"
                objectPosition="object-top"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red-600">
                About Metro Mart
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 [text-wrap:balance]">
                Direct from Production Floors to Modern Indian Wardrobes
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600">
                METRO MART bridges factory-direct garment manufacturing with contemporary men&apos;s
                retail. Whether you are a boutique owner stocking 200 shirts for the festive season
                or an individual shopper picking up a heavyweight hoodie, every garment delivers
                consistent Indian sizing (S–XXL), durable stitching, and honest pricing.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
                <div>
                  <p className="font-display text-3xl font-bold text-zinc-950 tabular-nums">1,200+</p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Active retail partners across 18 Indian states
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-zinc-950 tabular-nums">48 Hrs</p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Average dispatch turnaround on stocked lots
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-zinc-200 pt-6 text-xs text-zinc-700">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-zinc-950">Fabric &amp; Stitch QC</p>
                    <p className="text-zinc-600 mt-0.5">
                      Pre-shrunk cotton, colorfast dyeing, and inspected seams on every SKU.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Truck className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-zinc-950">Pan-India Logistics</p>
                    <p className="text-zinc-600 mt-0.5">
                      Courier delivery for retail orders &amp; transport hub dispatch for wholesale.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Direct Order Section */}
      <section id="contact" className="bg-white border-t border-zinc-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red-600">
                Contact &amp; WhatsApp Order Desk
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                Order Direct or Visit Our Wholesale Showroom
              </h2>
              <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                Need live stock videos, size charts, or immediate booking on UPI or Cash on
                Delivery? Speak directly with our dispatch team on WhatsApp.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-950"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Start WhatsApp Order</span>
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-zinc-200 p-5">
                <MapPin className="h-4 w-4 text-red-600" />
                <p className="mt-3 text-xs font-semibold text-zinc-950">Showroom &amp; Dispatch Hub</p>
                <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                  Plot 18, Garment Trade Arcade, Gandhi Nagar Main Road, New Delhi – 110031
                </p>
              </div>
              <div className="border border-zinc-200 p-5">
                <Phone className="h-4 w-4 text-red-600" />
                <p className="mt-3 text-xs font-semibold text-zinc-950">Phone &amp; Order Support</p>
                <p className="mt-1 text-sm text-zinc-950 font-medium tabular-nums">
                  {STORE_PHONE_DISPLAY}
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">{STORE_EMAIL}</p>
              </div>
              <div className="border border-zinc-200 p-5">
                <Clock className="h-4 w-4 text-red-600" />
                <p className="mt-3 text-xs font-semibold text-zinc-950">Business Hours</p>
                <p className="mt-1 text-sm text-zinc-600">Mon – Sat: 10:00 AM – 8:00 PM IST</p>
                <p className="mt-0.5 text-xs text-zinc-500">Sunday: WhatsApp enquiries only</p>
              </div>
              <div className="border border-zinc-200 p-5">
                <ShieldCheck className="h-4 w-4 text-red-600" />
                <p className="mt-3 text-xs font-semibold text-zinc-950">Accepted Payments</p>
                <p className="mt-1 text-sm text-zinc-600">
                  UPI ({STORE_UPI_ID}) &amp; Cash on Delivery across serviceable PIN codes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
