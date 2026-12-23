import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ColorOption, PriceMode, Product } from '../types';
import { formatINR } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  priceMode: PriceMode;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product, color: ColorOption) => void;
}

export function ProductCard({
  product,
  priceMode,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const displayPrice =
    priceMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
  const savingsPct = Math.round(
    ((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100,
  );

  return (
    <article className="group flex flex-col border border-zinc-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-zinc-400">
      {/* 4:3 Lookbook Media Frame */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-zinc-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600"
        aria-label={`View ${product.name}`}
      >
        <ResilientImage
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          className="h-full w-full"
          objectPosition={product.imagePosition || 'object-center'}
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          fallbackLabel={product.name}
        />

        {product.featuredLabel && (
          <span
            className={`absolute left-3 top-3 px-2 py-0.5 text-[11px] font-semibold tracking-wide ${
              product.featuredLabel === 'Bulk Deal'
                ? 'bg-red-600 text-white'
                : 'bg-zinc-950/90 text-white'
            }`}
          >
            {product.featuredLabel}
          </span>
        )}
      </button>

      {/* Card Metadata — Clean unboxed hierarchy */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-zinc-500">
          <span className="truncate">{product.category}</span>
          <span className="font-mono shrink-0">{product.sku}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1.5 text-left text-base font-semibold leading-snug text-zinc-950 transition-colors hover:text-red-600 cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mt-1 text-xs text-zinc-500 line-clamp-2 leading-relaxed">
          {product.bundleSummary || product.fabric}
        </p>

        {/* Color Swatches */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Colors for ${product.name}`}>
            {product.colors.map((color) => {
              const isSelected = selectedColor?.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`h-4 w-4 rounded-full border transition-transform cursor-pointer ${
                    isSelected
                      ? 'border-zinc-950 ring-1 ring-offset-1 ring-zinc-950 scale-110'
                      : 'border-zinc-300 hover:scale-110'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={isSelected}
                />
              );
            })}
          </div>
          <span className="text-[11px] text-zinc-500 truncate">{selectedColor?.name}</span>
        </div>

        {/* Baseline Pricing & Quick Action */}
        <div className="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-zinc-100 mt-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-zinc-950 tabular-nums">
                {formatINR(displayPrice)}
              </span>
              {priceMode === 'wholesale' && (
                <span className="text-xs text-zinc-400 line-through tabular-nums">
                  {formatINR(product.retailPrice)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-500 tabular-nums">
              {priceMode === 'wholesale'
                ? `MOQ ${product.wholesaleMoq} ${product.wholesaleMoq === 1 ? 'pack' : 'pcs'} · Save ${savingsPct}%`
                : `Wholesale ${formatINR(product.wholesalePrice)} (${product.wholesaleMoq}+)`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product, selectedColor || product.colors[0])}
            disabled={product.stock <= 0}
            className="inline-flex h-9 items-center gap-1.5 border border-zinc-950 bg-white px-3 text-xs font-semibold text-zinc-950 transition-colors duration-150 hover:bg-red-600 hover:border-red-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
