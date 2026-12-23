import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ALL_CATEGORIES,
  CollectionTag,
  ColorOption,
  PriceMode,
  Product,
  ProductCategory,
} from '../types';
import { ProductCard } from './ProductCard';

type CollectionFilter = 'All' | CollectionTag;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface CatalogSectionProps {
  products: Product[];
  priceMode: PriceMode;
  selectedCategory: 'All' | ProductCategory;
  activeCollection: CollectionFilter;
  onChangePriceMode: (mode: PriceMode) => void;
  onSelectCategory: (cat: 'All' | ProductCategory) => void;
  onSelectCollection: (col: CollectionFilter) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, color: ColorOption) => void;
}

const COLLECTION_TABS: { label: string; value: CollectionFilter }[] = [
  { label: 'All Styles', value: 'All' },
  { label: 'New Arrivals', value: 'New Arrival' },
  { label: 'Trending', value: 'Trending' },
  { label: 'Best Sellers', value: 'Best Seller' },
  { label: 'Premium Collection', value: 'Premium' },
  { label: 'Wholesale Deals', value: 'Wholesale Deal' },
];

export function CatalogSection({
  products,
  priceMode,
  selectedCategory,
  activeCollection,
  onChangePriceMode,
  onSelectCategory,
  onSelectCollection,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (activeCollection !== 'All' && !item.tags.includes(activeCollection)) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.fabric.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });

    const getPrice = (p: Product) =>
      priceMode === 'wholesale' ? p.wholesalePrice : p.retailPrice;

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getPrice(a) - getPrice(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getPrice(b) - getPrice(a));
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [products, selectedCategory, activeCollection, searchQuery, sortBy, priceMode]);

  const handleResetFilters = () => {
    setSearchQuery('');
    onSelectCategory('All');
    onSelectCollection('All');
    setSortBy('featured');
  };

  return (
    <section id="catalog" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Retail/Wholesale Mode Switch */}
        <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red-600">
              Complete Menswear Catalog
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Shop Ready-to-Wear &amp; Bulk Lots
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-zinc-500 hidden sm:inline">Pricing view</span>
            <div
              className="inline-flex border border-zinc-300 bg-zinc-100 p-0.5"
              role="group"
              aria-label="Pricing mode selector"
            >
              <button
                type="button"
                onClick={() => onChangePriceMode('retail')}
                className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  priceMode === 'retail'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                Retail Prices
              </button>
              <button
                type="button"
                onClick={() => onChangePriceMode('wholesale')}
                className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  priceMode === 'wholesale'
                    ? 'bg-red-600 text-white'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                Wholesale Rates
              </button>
            </div>
          </div>
        </div>

        {/* Collection Filter Tabs + Search & Sort */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {COLLECTION_TABS.map((tab) => {
              const active = activeCollection === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => onSelectCollection(tab.value)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-transparent bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search shirts, denim, SKU..."
                className="h-9 w-full border border-zinc-300 bg-white pl-9 pr-8 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                aria-label="Search garments"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-9 border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-800 focus:border-zinc-950 focus:outline-none cursor-pointer"
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* All 12 Men's Garment Categories */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-zinc-100 py-3 text-xs">
          <span className="font-semibold text-zinc-950">Categories:</span>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'font-semibold text-red-600 underline underline-offset-4'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            All ({products.length})
          </button>
          {ALL_CATEGORIES.map((category) => {
            const count = products.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'font-semibold text-red-600 underline underline-offset-4'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {category} <span className="text-zinc-400 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Results Meta */}
        <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
          <p className="tabular-nums">
            Showing <strong className="text-zinc-950">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'style' : 'styles'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            {activeCollection !== 'All' ? ` · ${activeCollection}` : ''}
            {' · '}
            <span className={priceMode === 'wholesale' ? 'text-red-600 font-semibold' : ''}>
              {priceMode === 'wholesale' ? 'Wholesale pricing active' : 'Retail MRP view'}
            </span>
          </p>
          {(selectedCategory !== 'All' || activeCollection !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-semibold text-zinc-900 underline underline-offset-4 hover:text-red-600 cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Uniform 3-Column Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceMode={priceMode}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-zinc-200 bg-zinc-50 py-16 px-6 text-center">
            <p className="font-display text-xl font-semibold text-zinc-950">
              No garments match your filters
            </p>
            <p className="mt-2 text-sm text-zinc-600">
              Try another search keyword or clear the active category selection.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-600 transition-colors cursor-pointer"
            >
              View Full Catalog
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
