import { ProductCategory } from '../types';
import { STORE_EMAIL, STORE_PHONE_DISPLAY } from '../utils/whatsapp';

interface FooterProps {
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  onOpenAdmin: () => void;
  onNavigateSection: (id: string) => void;
}

const FOOTER_CATEGORIES: ProductCategory[] = [
  "Men's T-Shirts",
  'Formal Shirts',
  'Casual Shirts',
  'Jeans & Denim',
  'Cargo Pants',
  'Jackets',
  'Ethnic Wear',
  'Wholesale Garment Bundles',
];

export function Footer({ onSelectCategory, onOpenAdmin, onNavigateSection }: FooterProps) {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-[0.06em] text-white">
              METRO <span className="text-red-600">MART</span>
            </p>
            <p className="mt-2 text-sm font-medium text-zinc-200">
              Men&apos;s Fashion. Wholesale Prices. Best Quality.
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              Readymade men&apos;s garments supplied directly to retail showrooms, multi-brand
              outlets, and individual shoppers across India.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Categories
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {FOOTER_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className="text-left text-zinc-400 transition-colors hover:text-white cursor-pointer"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Store &amp; Business
            </p>
            <div className="mt-3 flex flex-col gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigateSection('wholesale')}
                className="text-left text-zinc-400 hover:text-white cursor-pointer"
              >
                Wholesale Bulk Enquiry
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('about')}
                className="text-left text-zinc-400 hover:text-white cursor-pointer"
              >
                About Metro Mart
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="text-left text-zinc-400 hover:text-white cursor-pointer"
              >
                Contact &amp; WhatsApp Desk
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-left text-red-400 hover:text-red-300 font-medium cursor-pointer"
              >
                Merchant Admin Dashboard
              </button>
            </div>
            <p className="mt-4 text-xs text-zinc-400 tabular-nums">{STORE_PHONE_DISPLAY}</p>
            <p className="text-xs text-zinc-500">{STORE_EMAIL}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} METRO MART Garments. All rights reserved.</p>
          <p>Payments accepted: UPI · Cash on Delivery · Bank Transfer (GST Billing)</p>
        </div>
      </div>
    </footer>
  );
}
