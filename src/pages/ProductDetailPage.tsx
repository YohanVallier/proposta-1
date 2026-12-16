import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { catalog } from '../data/data';
import type { Product } from '../types/catalog';
import {
  buildWhatsappProductUrl,
  getColorHex,
  getColorImage,
  getDefaultSelectedColor,
  getDefaultSelectedSize,
  getGenderLabel,
  getRelatedProducts,
  isColorAvailable,
  isLightColor,
  isSizeAvailableForColor,
} from '../utils/catalog';

interface ProductDetailPageProps {
  onOpenSizeGuide: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductDetailPage({
  onOpenSizeGuide,
  onQuickView,
}: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();

  const product = useMemo(
    () => catalog.find((item) => item.slug === slug),
    [slug]
  );

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (!product) return;
    const defaultColor = getDefaultSelectedColor(product);
    const defaultSize = getDefaultSelectedSize(product, defaultColor);
    setSelectedColor(defaultColor);
    setSelectedSize(defaultSize);
    setActiveImage(getColorImage(product, defaultColor));
  }, [product]);

  const currentColor = product
    ? selectedColor || getDefaultSelectedColor(product)
    : '';
  const currentSize = product
    ? selectedSize || getDefaultSelectedSize(product, currentColor)
    : '';
  const colorImage = product ? getColorImage(product, currentColor) : '';
  const displayedImage = activeImage || colorImage;

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const merged = [colorImage, ...product.images].filter(Boolean);
    return Array.from(new Set(merged));
  }, [colorImage, product]);

  const relatedProducts = useMemo(
    () => (product ? getRelatedProducts(product, 4) : []),
    [product]
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
          Catálogo Wolf Strong
        </p>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-[#0B0B0D]">
          Peça não encontrada
        </h1>
        <p className="mt-3 text-sm text-[#5E5B55]">
          O modelo procurado não está listado nesta vitrine. Explore o catálogo
          completo para ver as 28 peças disponíveis.
        </p>
        <Link
          to="/colecao/todos"
          className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#664D3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Catálogo
        </Link>
      </div>
    );
  }

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    setActiveImage(getColorImage(product, color));
    if (!isSizeAvailableForColor(product, currentSize, color)) {
      setSelectedSize(getDefaultSelectedSize(product, color));
    }
  };

  const whatsappUrl = buildWhatsappProductUrl(product, currentColor, currentSize);
  const selectedComboAvailable = isSizeAvailableForColor(
    product,
    currentSize,
    currentColor
  );

  return (
    <div className="bg-[#F6F5F0]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-[#5E5B55] sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-[#0B0B0D]">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/colecao/${product.categorySlug}`}
            className="hover:text-[#0B0B0D]"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#0B0B0D]">{product.name}</span>
        </div>
      </div>

      {/* Product Detail Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery Column */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F6F5F0]">
                <img
                  src={displayedImage}
                  alt={`${product.name} — Cor ${currentColor}`}
                  className={`h-full w-full object-cover object-top ${
                    !product.hasStock ? 'opacity-65 grayscale-[30%]' : ''
                  }`}
                />
              </div>

              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {!product.hasStock ? (
                  <span className="bg-[#0B0B0D] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                    Indisponível na loja
                  </span>
                ) : (
                  product.isOnSale &&
                  product.discountPercent > 0 && (
                    <span className="bg-[#A61C1C] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                      -{product.discountPercent}% OFF
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
                {galleryImages.map((imgPath, idx) => {
                  const active = imgPath === displayedImage;
                  return (
                    <button
                      key={`${imgPath}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgPath)}
                      aria-label={`Ver imagem ${idx + 1} de ${product.name}`}
                      className={`aspect-square overflow-hidden border bg-[#FFFFFF] transition-all ${
                        active
                          ? 'border-[#0B0B0D] ring-1 ring-[#0B0B0D]'
                          : 'border-[#E6E2DA] opacity-80 hover:border-[#664D3A] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgPath}
                        alt={`${product.name} foto ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Specifications & Actions Column */}
          <div className="lg:col-span-5">
            <div className="border border-[#E6E2DA] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                <Link
                  to={`/colecao/${product.categorySlug}`}
                  className="hover:text-[#0B0B0D]"
                >
                  {product.categoryLabel}
                </Link>
                <span>·</span>
                <span>{getGenderLabel(product.gender)}</span>
              </div>

              <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#0B0B0D] sm:text-5xl">
                {product.name}
              </h1>

              {/* Stock Status Notice if out of stock */}
              {!product.hasStock && (
                <div className="mt-4 border border-[#0B0B0D] bg-[#F6F5F0] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0D]">
                    Indisponível na loja
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5B55]">
                    Esta peça está sem grade ativa no estoque oficial no momento.
                    Consulte previsão de reposição pelo WhatsApp.
                  </p>
                </div>
              )}

              {/* Pricing Block */}
              <div className="mt-5 border-y border-[#E6E2DA] py-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  {product.compareAtPriceFormatted && (
                    <span className="text-base text-[#5E5B55] line-through">
                      {product.compareAtPriceFormatted}
                    </span>
                  )}
                  <span className="text-3xl font-bold tracking-tight text-[#0B0B0D]">
                    {product.priceFormatted}
                  </span>
                  {product.isOnSale && product.discountPercent > 0 && (
                    <span className="bg-[#A61C1C] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      Economize {product.discountPercent}%
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border border-[#664D3A]/30 bg-[#F6F5F0] px-3.5 py-2.5">
                  <span className="text-sm font-bold text-[#664D3A]">
                    {product.pixPriceFormatted} no Pix
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0B0B0D]">
                    5% OFF aplicado
                  </span>
                </div>

                {product.installmentsText && (
                  <p className="mt-2.5 text-xs font-medium text-[#5E5B55]">
                    Cartão de crédito: <strong className="text-[#0B0B0D]">{product.installmentsText}</strong>
                  </p>
                )}
              </div>

              {/* Color Swatches */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
                    Cor selecionada:{' '}
                    <span className="font-medium normal-case text-[#664D3A]">
                      {currentColor}
                    </span>
                  </span>
                  {!isColorAvailable(product, currentColor) && (
                    <span className="font-semibold text-[#A61C1C]">
                      Indisponível nesta cor
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.availableColors.map((color) => {
                    const selected = color === currentColor;
                    const colorAvail = isColorAvailable(product, color);
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleColorChange(color)}
                        className={`inline-flex items-center gap-2 border px-3 py-2 text-xs transition-all ${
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
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
                    Grade de Tamanhos
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSizeGuide(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#664D3A] underline underline-offset-4 hover:text-[#0B0B0D]"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Guia de tamanhos e medidas
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => {
                    const available = isSizeAvailableForColor(
                      product,
                      size,
                      currentColor
                    );
                    const isSelected = currentSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(size)}
                        title={
                          available
                            ? `${size} disponível em ${currentColor}`
                            : `${size} esgotado em ${currentColor}`
                        }
                        className={`min-w-[52px] border px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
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

                <p className="mt-2.5 text-xs text-[#5E5B55]">
                  {product.hasStock ? (
                    selectedComboAvailable ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0B0B0D]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#664D3A]" />
                        Combinação disponível: {currentColor} · Tamanho {currentSize}
                      </span>
                    ) : (
                      <span className="text-[#A61C1C]">
                        Esta cor não possui o tamanho selecionado disponível no momento.
                      </span>
                    )
                  ) : (
                    <span>Nenhuma variação disponível no momento.</span>
                  )}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3 border-t border-[#E6E2DA] pt-6">
                {product.hasStock ? (
                  <a
                    href={product.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-[#0B0B0D] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#664D3A]"
                  >
                    Comprar na Loja Oficial
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <a
                    href={product.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-[#E6E2DA] bg-[#F6F5F0] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#5E5B55] transition-colors hover:border-[#0B0B0D] hover:text-[#0B0B0D]"
                  >
                    Indisponível na loja — Conferir página oficial
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-[#664D3A] bg-[#FFFFFF] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#664D3A] transition-colors hover:bg-[#664D3A] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Tirar dúvida no WhatsApp
                </a>
              </div>

              {/* Official Terms Mini-List */}
              <div className="mt-6 space-y-2.5 border-t border-[#E6E2DA] pt-5 text-xs text-[#5E5B55]">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 shrink-0 text-[#664D3A]" />
                  <span>
                    Frete grátis acima de <strong className="text-[#0B0B0D]">R$30,00</strong> conforme condição no carrinho oficial.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#664D3A]" />
                  <span>
                    Troca ou devolução em até <strong className="text-[#0B0B0D]">7 dias</strong> após a compra.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-[#E6E2DA] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                  Continue Explorando
                </p>
                <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                  Peças Relacionadas
                </h2>
              </div>
              <Link
                to={`/colecao/${product.categorySlug}`}
                className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0D] underline underline-offset-4 hover:text-[#664D3A]"
              >
                Ver toda a categoria {product.categoryLabel}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
