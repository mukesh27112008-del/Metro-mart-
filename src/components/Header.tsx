import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  activeView: 'store' | 'admin';
  cartCount: number;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin: () => void;
  onOpenBundles: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export function Header({
  activeView,
  cartCount,
  onNavigateSection,
  onOpenAdmin,
  onOpenBundles,
  onOpenCart,
  onGoHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(onGoHome)}
          className="font-display text-2xl font-bold tracking-[0.06em] text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          aria-label="METRO MART Home"
        >
          METRO <span className="text-red-600">MART</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-700" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => onNavigateSection('catalog')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-zinc-950 hover:underline underline-offset-4 ${
              activeView === 'store' ? 'text-zinc-950' : ''
            }`}
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('wholesale')}
            className="whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-zinc-950 hover:underline underline-offset-4"
          >
            Wholesale
          </button>
          <button
            type="button"
            onClick={onOpenBundles}
            className="whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-zinc-950 hover:underline underline-offset-4"
          >
            Bundles
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            className="whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-zinc-950 hover:underline underline-offset-4"
          >
            About
          </button>
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-red-600 hover:underline underline-offset-4 ${
              activeView === 'admin' ? 'text-red-600 font-semibold underline' : ''
            }`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="group inline-flex items-center gap-2 bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-red-600 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={2} />
            <span>Bag</span>
            <span className="tabular-nums text-red-400 group-hover:text-white">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 text-zinc-900 md:hidden cursor-pointer hover:bg-zinc-100"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1 text-sm font-medium text-zinc-800">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('catalog'))}
              className="py-2.5 text-left border-b border-zinc-100 hover:text-red-600 cursor-pointer"
            >
              Catalog
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('wholesale'))}
              className="py-2.5 text-left border-b border-zinc-100 hover:text-red-600 cursor-pointer"
            >
              Wholesale
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenBundles)}
              className="py-2.5 text-left border-b border-zinc-100 hover:text-red-600 cursor-pointer"
            >
              Bundles
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('about'))}
              className="py-2.5 text-left border-b border-zinc-100 hover:text-red-600 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateSection('contact'))}
              className="py-2.5 text-left border-b border-zinc-100 hover:text-red-600 cursor-pointer"
            >
              Contact & WhatsApp
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenAdmin)}
              className={`py-2.5 text-left cursor-pointer ${
                activeView === 'admin' ? 'text-red-600 font-semibold' : 'hover:text-red-600'
              }`}
            >
              Admin Dashboard
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
