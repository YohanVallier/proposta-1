import { ExternalLink, MessageCircle, Ruler, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types/catalog';
import {
  buildWhatsappProductUrl,
  getColorHex,
  getColorImage,
  getDefaultSelectedColor,
  getDefaultSelectedSize,
  getGenderLabel,
  isColorAvailable,
  isLightColor,
  isSizeAvailableForColor,
} from '../utils/catalog';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenSizeGuide: (product: Product) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onOpenSizeGuide,
}: QuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    const defaultColor = getDefaultSelectedColor(product);
    setSelectedColor(defaultColor);
    setSelectedSize(getDefaultSelectedSize(product, defaultColor));
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const currentColor = selectedColor || getDefaultSelectedColor(product);
  const currentImage = getColorImage(product, currentColor);
  const whatsappUrl = buildWhatsappProductUrl(product, currentColor, selectedSize);

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    if (!isSizeAvailableForColor(product, selectedSize, color)) {
      setSelectedSize(getDefaultSelectedSize(product, color));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#E6E2DA] bg-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#E6E2DA] bg-[#FFFFFF]/95 text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
          aria-label="Fechar visualização rápida"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image */}
          <div className="relative bg-[#F6F5F0] md:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={currentImage}
                alt={`${product.name} - ${currentColor}`}
                className={`h-full w-full object-cover object-top ${
                  !product.hasStock ? 'opacity-65 grayscale-[30%]' : ''
                }`}
              />
            </div>
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {!product.hasStock ? (
                <span className="bg-[#0B0B0D] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  Indisponível na loja
                </span>
              ) : (
                product.isOnSale &&
                product.discountPercent > 0 && (
                  <span className="bg-[#A61C1C] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                    -{product.discountPercent}% OFF
                  </span>
                )
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#664D3A]">
                <span>{product.categoryLabel}</span>
                <span>·</span>
                <span>{getGenderLabel(product.gender)}</span>
              </div>

              <h2
                id="quickview-title"
                className="mt-2 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#0B0B0D] sm:text-4xl"
              >
                {product.name}
              </h2>

              {/* Pricing */}
              <div className="mt-4 border-y border-[#E6E2DA] py-4">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {product.compareAtPriceFormatted && (
                    <span className="text-sm text-[#5E5B55] line-through">
                      {product.compareAtPriceFormatted}
                    </span>
                  )}
                  <span className="text-2xl font-bold text-[#0B0B0D]">
                    {product.priceFormatted}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#664D3A]">
                  {product.pixPriceFormatted}{' '}
                  <span className="font-normal text-[#5E5B55]">no Pix (5% OFF)</span>
                </p>
                {product.installmentsText && (
                  <p className="mt-0.5 text-xs text-[#5E5B55]">
                    ou {product.installmentsText}
                  </p>
                )}
              </div>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#0B0B0D]">
                    Cor: <span className="font-normal text-[#5E5B55]">{currentColor}</span>
                  </span>
                  {!isColorAvailable(product, currentColor) && (
                    <span className="text-[11px] font-medium text-[#A61C1C]">
                      Cor esgotada
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.availableColors.map((color) => {
                    const selected = color === currentColor;
                    const colorAvail = isColorAvailable(product, color);
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        title={colorAvail ? color : `${color} (esgotado)`}
                        className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-all ${
                          selected
                            ? 'border-[#0B0B0D] bg-[#F6F5F0] font-semibold text-[#0B0B0D]'
                            : 'border-[#E6E2DA] bg-[#FFFFFF] text-[#5E5B55] hover:border-[#664D3A]'
                        } ${!colorAvail ? 'opacity-60' : ''}`}
                      >
                        <span
                          className={`h-3.5 w-3.5 rounded-full ${
                            isLightColor(color) ? 'border border-[#D3CEC3]' : ''
                          }`}
                          style={{ backgroundColor: getColorHex(color) }}
                        />
                        <span>{color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]">
                    Tamanhos ({currentColor})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSizeGuide(product)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#664D3A] underline underline-offset-4 hover:text-[#0B0B0D]"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Guia de tamanhos
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => {
                    const available = isSizeAvailableForColor(
                      product,
                      size,
                      currentColor
                    );
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] border px-3 py-2 text-xs font-semibold uppercase transition-colors ${
                          !available
                            ? 'cursor-not-allowed border-[#E6E2DA] bg-[#F6F5F0] text-[#B8B2A6] line-through'
                            : isSelected
                              ? 'border-[#0B0B0D] bg-[#0B0B0D] text-white'
                              : 'border-[#E6E2DA] bg-[#FFFFFF] text-[#0B0B0D] hover:border-[#0B0B0D]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5 border-t border-[#E6E2DA] pt-5">
              {product.hasStock ? (
                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 bg-[#0B0B0D] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#664D3A]"
                >
                  Comprar na Loja Oficial
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div className="border border-[#E6E2DA] bg-[#F6F5F0] px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-[#5E5B55]">
                  Peça temporariamente indisponível na loja
                </div>
              )}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  to={`/produto/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-center border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] transition-colors hover:bg-[#F6F5F0]"
                >
                  Ver detalhes completos
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 border border-[#E6E2DA] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#664D3A] transition-colors hover:border-[#664D3A] hover:bg-[#F6F5F0]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
