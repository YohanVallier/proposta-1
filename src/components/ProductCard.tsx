import { Eye, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types/catalog';
import {
  getColorHex,
  getColorImage,
  getGenderLabel,
  isLightColor,
} from '../utils/catalog';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [activeColor, setActiveColor] = useState<string>(
    product.availableColors[0] ?? 'Padrão da foto'
  );

  const displayedImage = getColorImage(product, activeColor);

  return (
    <article className="group flex flex-col border border-[#E6E2DA] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0B0B0D]">
      {/* Media frame */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F6F5F0]">
        <Link
          to={`/produto/${product.slug}`}
          className="block h-full w-full"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <img
            src={displayedImage}
            alt={`${product.name} - ${activeColor}`}
            loading="lazy"
            className={`h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
              !product.hasStock ? 'opacity-65 grayscale-[35%]' : ''
            }`}
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!product.hasStock ? (
            <span className="bg-[#0B0B0D] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              Indisponível na loja
            </span>
          ) : (
            product.isOnSale &&
            product.discountPercent > 0 && (
              <span className="bg-[#A61C1C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                -{product.discountPercent}% OFF
              </span>
            )
          )}
        </div>

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#E6E2DA] bg-[#FFFFFF]/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] backdrop-blur-sm transition-all hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-white"
          aria-label={`Espiar ${product.name}`}
        >
          <Eye className="h-3.5 w-3.5" />
          Espiar
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#664D3A]">
            <span className="truncate">{product.categoryLabel}</span>
            <span className="shrink-0 text-[#5E5B55]">
              {getGenderLabel(product.gender)}
            </span>
          </div>

          <h3 className="mt-1.5 font-sans text-sm font-semibold leading-snug text-[#0B0B0D]">
            <Link
              to={`/produto/${product.slug}`}
              className="transition-colors hover:text-[#664D3A]"
            >
              {product.name}
            </Link>
          </h3>

          {/* Interactive color swatches */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {product.availableColors.map((color) => {
              const isSelected = color === activeColor;
              return (
                <button
                  key={color}
                  type="button"
                  onMouseEnter={() => setActiveColor(color)}
                  onClick={() => setActiveColor(color)}
                  title={color}
                  aria-label={`Selecionar cor ${color} para ${product.name}`}
                  className={`flex h-5 w-5 items-center justify-center rounded-full transition-transform ${
                    isSelected
                      ? 'ring-1 ring-[#0B0B0D] ring-offset-2 ring-offset-white'
                      : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${
                      isLightColor(color) ? 'border border-[#D3CEC3]' : ''
                    }`}
                    style={{ backgroundColor: getColorHex(color) }}
                  />
                </button>
              );
            })}
            <span className="ml-1 truncate text-[11px] text-[#5E5B55]">
              {activeColor}
            </span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-4 border-t border-[#E6E2DA] pt-3">
          {product.hasStock ? (
            <>
              <div className="flex flex-wrap items-baseline gap-2">
                {product.compareAtPriceFormatted && (
                  <span className="text-xs text-[#5E5B55] line-through">
                    {product.compareAtPriceFormatted}
                  </span>
                )}
                <span className="text-base font-bold text-[#0B0B0D]">
                  {product.priceFormatted}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-[#664D3A]">
                {product.pixPriceFormatted}{' '}
                <span className="font-normal text-[#5E5B55]">no Pix</span>
              </p>
              {product.installmentsText ? (
                <p className="mt-0.5 text-[11px] text-[#5E5B55]">
                  {product.installmentsText}
                </p>
              ) : (
                <p className="mt-0.5 text-[11px] text-[#5E5B55]">
                  Tamanhos: {product.availableSizes.join(' · ')}
                </p>
              )}
            </>
          ) : (
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5B55]">
                Indisponível na loja
              </p>
              <p className="text-[11px] text-[#5E5B55]">
                Último valor registrado: {product.priceFormatted}
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center gap-2">
            <Link
              to={`/produto/${product.slug}`}
              className="flex-1 border border-[#0B0B0D] bg-[#FFFFFF] py-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] transition-colors hover:bg-[#0B0B0D] hover:text-white"
            >
              Ver Peça
            </Link>
            {product.hasStock && (
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Comprar na Loja Oficial"
                aria-label={`Comprar ${product.name} na Loja Oficial`}
                className="flex h-[34px] w-[34px] shrink-0 items-center justify-center border border-[#E6E2DA] bg-[#F6F5F0] text-[#0B0B0D] transition-colors hover:border-[#664D3A] hover:bg-[#664D3A] hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
