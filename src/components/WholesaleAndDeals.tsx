import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/catalog';
import { ALL_CATEGORIES, BulkEnquiry, Product, ProductCategory } from '../types';
import { buildWhatsAppLink, formatINR } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface WholesaleAndDealsProps {
  bundleProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onSubmitEnquiry: (enquiry: Omit<BulkEnquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export function WholesaleAndDeals({
  bundleProducts,
  onSelectProduct,
  onSubmitEnquiry,
}: WholesaleAndDealsProps) {
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Wholesale Garment Bundles');
  const [estimatedQuantity, setEstimatedQuantity] = useState('100');
  const [preferredSizes, setPreferredSizes] = useState('S, M, L, XL, XXL (balanced ratio)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactName.trim() || !phone.trim()) return;

    onSubmitEnquiry({
      businessName: businessName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      category,
      estimatedQuantity: Math.max(12, Number(estimatedQuantity) || 12),
      preferredSizes: preferredSizes.trim() || 'Mixed S–XXL',
      notes: notes.trim(),
    });

    setSubmitted(true);
    setBusinessName('');
    setContactName('');
    setPhone('');
    setEmail('');
    setCity('');
    setEstimatedQuantity('100');
    setNotes('');
  };

  const whatsappGeneralBulk = buildWhatsAppLink(
    'Hello METRO MART Wholesale Desk, I want to request your latest wholesale price sheet and bundle catalog.',
  );

  return (
    <section id="wholesale" className="bg-zinc-950 text-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red-500">
              Wholesale Bulk Deals &amp; Offers
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Built for Retailers, Boutiques &amp; Distributors
            </h2>
          </div>
          <a
            href={whatsappGeneralBulk}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-zinc-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-red-500 hover:bg-red-600 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Request Price List on WhatsApp</span>
          </a>
        </div>

        {/* Wholesale Bundle Lots Row */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {bundleProducts.slice(0, 4).map((bundle) => {
            const discount = Math.round(
              ((bundle.retailPrice - bundle.wholesalePrice) / bundle.retailPrice) * 100,
            );
            return (
              <button
                key={bundle.id}
                type="button"
                onClick={() => onSelectProduct(bundle)}
                className="group flex flex-col border border-zinc-800 bg-zinc-900/60 text-left transition-colors hover:border-red-600 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={bundle.image}
                    alt={bundle.name}
                    className="h-full w-full"
                    objectPosition={bundle.imagePosition || 'object-center'}
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-medium text-red-400">
                    Wholesale Lot · Save {discount}%
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white leading-snug">
                    {bundle.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 line-clamp-2">
                    {bundle.bundleSummary}
                  </p>
                  <div className="mt-auto pt-4 flex items-baseline justify-between border-t border-zinc-800 mt-4">
                    <span className="font-mono text-base font-semibold text-white tabular-nums">
                      {formatINR(bundle.wholesalePrice)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-red-400">
                      <span>View lot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Special Wholesale Offers Slab Matrix + Bulk Enquiry Form */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left: Tiered Offer Table + Lookbook */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Special Wholesale Slab Offers
              </h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Combine styles across formal shirts, heavyweight tees, denim, and ethnic wear to
                unlock automatic volume slab discounts and GST-compliant invoicing.
              </p>
            </div>

            <div className="border border-zinc-800 divide-y divide-zinc-800">
              <div className="grid grid-cols-3 bg-zinc-900 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <span>Order Volume</span>
                <span>Discount Slab</span>
                <span className="text-right">Extra Benefit</span>
              </div>
              <div className="grid grid-cols-3 items-center px-4 py-3.5 text-xs">
                <span className="font-semibold text-white tabular-nums">12 – 49 pcs</span>
                <span className="text-zinc-300 tabular-nums">35% – 40% off MRP</span>
                <span className="text-right text-zinc-400">Standard poly-pack</span>
              </div>
              <div className="grid grid-cols-3 items-center px-4 py-3.5 text-xs bg-zinc-900/40">
                <span className="font-semibold text-white tabular-nums">50 – 199 pcs</span>
                <span className="text-red-400 font-semibold tabular-nums">42% – 48% off MRP</span>
                <span className="text-right text-zinc-300">Free transport hub drop</span>
              </div>
              <div className="grid grid-cols-3 items-center px-4 py-3.5 text-xs">
                <span className="font-semibold text-white tabular-nums">200+ pcs</span>
                <span className="text-red-400 font-semibold tabular-nums">Custom factory quote</span>
                <span className="text-right text-zinc-300">Private label option</span>
              </div>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden border border-zinc-800">
              <ResilientImage
                src={STUDIO_IMAGES.ethnic}
                alt="METRO MART festive ethnic wear collection crafted for wholesale buyers"
                className="h-full w-full"
                objectPosition="object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-red-400">
                  Premium Quality Collection
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Festive Kurtas, Tailored Suiting &amp; Heavyweight Fleece
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  100% QC inspected for stitching strength, shrinkage control, and color fastness.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Working Bulk Order Enquiry Form */}
          <div className="lg:col-span-7 border border-zinc-800 bg-white text-zinc-950 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-zinc-950">
              Bulk Order Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Share your store requirements. Our wholesale desk replies with slab pricing and
              dispatch estimates within 2 business hours.
            </p>

            {submitted ? (
              <div className="mt-6 border border-zinc-200 bg-zinc-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-zinc-950">
                      Bulk enquiry received by METRO MART
                    </p>
                    <p className="mt-1 text-sm text-zinc-600">
                      Your enquiry is logged in the Admin Dashboard. Our team will reach out shortly
                      with a custom wholesale quotation.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600 transition-colors cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                      <a
                        href={whatsappGeneralBulk}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:border-zinc-950"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Follow up on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Shop / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Classic Menswear Hub"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@store.in"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    City &amp; State
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mumbai, Maharashtra"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Primary Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="h-10 w-full border border-zinc-300 bg-white px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none cursor-pointer"
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Estimated Quantity (pcs)
                  </label>
                  <input
                    type="number"
                    min={12}
                    value={estimatedQuantity}
                    onChange={(e) => setEstimatedQuantity(e.target.value)}
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 tabular-nums focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Size Ratio Preference
                  </label>
                  <input
                    type="text"
                    value={preferredSizes}
                    onChange={(e) => setPreferredSizes(e.target.value)}
                    placeholder="S, M, L, XL, XXL"
                    className="h-10 w-full border border-zinc-300 px-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Requirement Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention preferred colors, fabrics, delivery city, or branding needs..."
                    className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-zinc-500">
                    GST billing and pan-India transport booking available for all bulk lots.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-red-600 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-950 cursor-pointer whitespace-nowrap"
                  >
                    <span>Submit Bulk Enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
