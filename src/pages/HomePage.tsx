import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Instagram,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { catalog, categories, siteInfo } from '../data/data';
import type {
  CategorySlug,
  GenderFilter,
  Product,
  SortOption,
} from '../types/catalog';
import { filterAndSortProducts, getCategoryCount } from '../utils/catalog';

interface HomePageProps {
  onQuickView: (product: Product) => void;
}

const GENDER_OPTIONS: Array<{ value: GenderFilter; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'unissex', label: 'Unissex' },
];

export default function HomePage({ onQuickView }: HomePageProps) {
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('todos');
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug | 'todas'>('todas');
  const [onlyOnSale, setOnlyOnSale] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const onSaleProducts = useMemo(
    () =>
      catalog
        .filter((p) => p.isOnSale)
        .sort((a, b) => b.discountPercent - a.discountPercent),
    []
  );

  const maxDiscount = useMemo(
    () => Math.max(...catalog.map((p) => p.discountPercent)),
    []
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(catalog, {
        gender: genderFilter,
        category: categoryFilter,
        onlyOnSale,
        query: searchQuery,
        sort: sortBy,
      }),
    [genderFilter, categoryFilter, onlyOnSale, searchQuery, sortBy]
  );

  const hasActiveFilters =
    genderFilter !== 'todos' ||
    categoryFilter !== 'todas' ||
    onlyOnSale ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setGenderFilter('todos');
    setCategoryFilter('todas');
    setOnlyOnSale(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div>
      {/* 1. HERO EDITORIAL ASSIMÉTRICO */}
      <section className="border-b border-[#E6E2DA] bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-[#664D3A]/40 bg-[#FFFFFF] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#664D3A]">
                <Sparkles className="h-3.5 w-3.5" />
                Coleção Oficial · {catalog.length} Peças no Catálogo
              </div>

              <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#0B0B0D] sm:text-6xl lg:text-[74px]">
                Performance <span className="italic text-[#664D3A]">Editorial</span>{' '}
                para Treino Pesado.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E5B55] sm:text-lg">
                {siteInfo.tagline}
              </p>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/colecao/todos"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0B0B0D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#664D3A]"
                >
                  Explorar Coleção
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/colecao/ofertas"
                  className="inline-flex items-center justify-center gap-2 border border-[#664D3A] bg-[#FFFFFF] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#664D3A] transition-colors hover:bg-[#664D3A] hover:text-white"
                >
                  <Tag className="h-3.5 w-3.5" />
                  Ofertas até {maxDiscount}% OFF
                </Link>
              </div>

              {/* Architectural Key Facts */}
              <div className="mt-8 grid grid-cols-3 border border-[#E6E2DA] bg-[#FFFFFF]">
                <div className="border-r border-[#E6E2DA] p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#0B0B0D] sm:text-3xl">
                    5% OFF
                  </span>
                  <span className="text-[11px] font-medium text-[#5E5B55]">
                    No pagamento via Pix
                  </span>
                </div>
                <div className="border-r border-[#E6E2DA] p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#664D3A] sm:text-3xl">
                    {onSaleProducts.length} Peças
                  </span>
                  <span className="text-[11px] font-medium text-[#5E5B55]">
                    Com 28% a {maxDiscount}% OFF
                  </span>
                </div>
                <div className="p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#0B0B0D] sm:text-3xl">
                    7 Dias
                  </span>
                  <span className="text-[11px] font-medium text-[#5E5B55]">
                    Para troca ou devolução
                  </span>
                </div>
              </div>

              {/* Quick Category Links */}
              <div className="mt-6">
                <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5E5B55]">
                  Acesso rápido por linha
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/colecao/${cat.slug}`}
                      className="border border-[#E6E2DA] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-white"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Asymmetric Editorial Photography Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 items-stretch gap-3 sm:gap-4">
                <Link
                  to="/colecao/conjuntos-macacoes"
                  className="group relative col-span-7 flex h-full flex-col overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]"
                >
                  <div className="relative min-h-[320px] w-full flex-1 overflow-hidden">
                    <img
                      src={siteInfo.banners.heroEditorial}
                      alt="Wolf Strong — Conjuntos e Macacões"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="shrink-0 border-t border-[#E6E2DA] bg-[#FFFFFF] px-3.5 py-2.5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                      Destaque Editorial
                    </span>
                    <span className="text-xs font-semibold text-[#0B0B0D]">
                      Conjuntos &amp; Macacões
                    </span>
                  </div>
                </Link>

                <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                  <Link
                    to="/colecao/tops"
                    className="group relative flex-1 overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={siteInfo.banners.heroSecondary}
                        alt="Wolf Strong — Linha Feminina Tops"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-[#E6E2DA] bg-[#FFFFFF] px-3 py-2">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                        Feminino
                      </span>
                      <span className="text-xs font-semibold text-[#0B0B0D]">
                        Tops &amp; Sustentação
                      </span>
                    </div>
                  </Link>

                  <Link
                    to="/colecao/masculino"
                    className="group relative flex-1 overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={siteInfo.banners.heroMen}
                        alt="Wolf Strong — Linha Masculina Camisas e Regatas"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-[#E6E2DA] bg-[#FFFFFF] px-3 py-2">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                        Masculino
                      </span>
                      <span className="text-xs font-semibold text-[#0B0B0D]">
                        Camisas &amp; Regatas
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES STRIP (6 categories with real counts) */}
      <section className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Curadoria por Categoria
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                Todas as Linhas do Catálogo
              </h2>
            </div>
            <Link
              to="/colecao/todos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0D] underline underline-offset-4 hover:text-[#664D3A]"
            >
              Ver catálogo completo ({catalog.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.slug);
              return (
                <Link
                  key={cat.slug}
                  to={`/colecao/${cat.slug}`}
                  className="group flex flex-col border border-[#E6E2DA] bg-[#F6F5F0] transition-colors hover:border-[#0B0B0D]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF]">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                        {count} {count === 1 ? 'peça' : 'peças'}
                      </span>
                      <h3 className="mt-0.5 font-sans text-sm font-bold text-[#0B0B0D] group-hover:text-[#664D3A]">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#5E5B55]">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE FILTERABLE SHOWCASE */}
      <section id="vitrine-completa" className="border-b border-[#E6E2DA] bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Vitrine Interativa
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-5xl">
                Explore o Catálogo Completo
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E5B55]">
              Exibindo{' '}
              <span className="text-[#0B0B0D]">{filteredProducts.length}</span> de{' '}
              {catalog.length} peças
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-8 space-y-4 border border-[#E6E2DA] bg-[#FFFFFF] p-4 sm:p-5">
            {/* Top row: Gender Tabs + Search + Sort */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Gender filter */}
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por gênero">
                {GENDER_OPTIONS.map((opt) => {
                  const active = genderFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setGenderFilter(opt.value)}
                      className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'border-[#0B0B0D] bg-[#0B0B0D] text-white'
                          : 'border-[#E6E2DA] bg-[#F6F5F0] text-[#5E5B55] hover:border-[#0B0B0D] hover:text-[#0B0B0D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setOnlyOnSale((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    onlyOnSale
                      ? 'border-[#A61C1C] bg-[#A61C1C] text-white'
                      : 'border-[#E6E2DA] bg-[#FFFFFF] text-[#A61C1C] hover:border-[#A61C1C]'
                  }`}
                >
                  <Tag className="h-3.5 w-3.5" />
                  Apenas Ofertas ({onSaleProducts.length})
                </button>
              </div>

              {/* Search & Sort */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5B55]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar peça ou cor..."
                    aria-label="Filtrar peças no catálogo"
                    className="h-10 w-full border border-[#E6E2DA] bg-[#F6F5F0] pl-9 pr-3 text-xs text-[#0B0B0D] placeholder:text-[#5E5B55] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#664D3A]" />
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Ordenar peças"
                      className="h-10 appearance-none border border-[#E6E2DA] bg-[#F6F5F0] py-2.5 pl-3 pr-8 text-xs font-semibold uppercase leading-[1.15] tracking-wider text-[#0B0B0D] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      <option value="featured">Destaques</option>
                      <option value="discount">Maior desconto</option>
                      <option value="price-asc">Menor preço</option>
                      <option value="price-desc">Maior preço</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E5B55]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Category pills row */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#E6E2DA] pt-3.5">
              <button
                type="button"
                onClick={() => setCategoryFilter('todas')}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === 'todas'
                    ? 'border-[#664D3A] bg-[#664D3A] text-white'
                    : 'border-[#E6E2DA] bg-[#FFFFFF] text-[#5E5B55] hover:border-[#664D3A] hover:text-[#0B0B0D]'
                }`}
              >
                Todas as Categorias
              </button>
              {categories.map((cat) => {
                const active = categoryFilter === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#664D3A] bg-[#664D3A] text-white'
                        : 'border-[#E6E2DA] bg-[#FFFFFF] text-[#5E5B55] hover:border-[#664D3A] hover:text-[#0B0B0D]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto text-xs font-semibold text-[#664D3A] underline underline-offset-4 hover:text-[#0B0B0D]"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 border border-[#E6E2DA] bg-[#FFFFFF] p-12 text-center">
              <p className="font-display text-3xl font-extrabold uppercase text-[#0B0B0D]">
                Nenhuma peça corresponde aos filtros
              </p>
              <p className="mt-2 text-sm text-[#5E5B55]">
                Ajuste a combinação de gênero, categoria ou termo de busca.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 bg-[#0B0B0D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#664D3A]"
              >
                Mostrar todo o catálogo
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. DEDICATED "OFERTAS REAIS" SECTION (ONLY the 12 discounted products) */}
      <section className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6E2DA] pb-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#A61C1C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                <Tag className="h-3 w-3" />
                Seleção Verificada · {onSaleProducts.length} Peças
              </div>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-5xl">
                Ofertas Reais — 28% a {maxDiscount}% OFF
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#5E5B55]">
                Peças selecionadas com redução real de preço em relação ao valor
                original da loja oficial, acumulando 5% OFF adicional no Pix.
              </p>
            </div>
            <Link
              to="/colecao/ofertas"
              className="inline-flex shrink-0 items-center gap-2 border border-[#0B0B0D] bg-[#0B0B0D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#664D3A] hover:border-[#664D3A]"
            >
              Ver Página de Ofertas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {onSaleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BALANCED 2-COLUMN EDITORIAL STORY SPLIT */}
      <section className="border-b border-[#E6E2DA] bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch border border-[#E6E2DA] bg-[#FFFFFF] lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[380px] overflow-hidden bg-[#F6F5F0]">
                <img
                  src={siteInfo.banners.editorialSplit}
                  alt="Editorial Wolf Strong — Moda fitness dentro e fora da academia"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-14">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#664D3A]">
                  Essência Wolf Strong
                </p>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#0B0B0D] sm:text-5xl">
                  Conforto, Durabilidade e Estilo Dentro e Fora da Academia.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5E5B55] sm:text-base">
                  {siteInfo.tagline} Cada peça desta vitrine reflete as cores,
                  tamanhos e valores atualizados da loja oficial para que você
                  escolha com clareza antes de finalizar o pedido.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E6E2DA] pt-6 sm:grid-cols-2">
                  {siteInfo.benefits.map((item) => (
                    <div key={item.title}>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5E5B55]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E6E2DA] pt-6">
                <Link
                  to="/colecao/todos"
                  className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#664D3A]"
                >
                  Explorar Catálogo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteInfo.officialStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#E6E2DA] bg-[#F6F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
                >
                  Ir para Loja Oficial
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM BANNER (@wolfstrong_moda) */}
      <section className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 border border-[#E6E2DA] bg-[#F6F5F0] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                <Instagram className="h-4 w-4" />
                Comunidade Oficial
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-5xl">
                Acompanhe {siteInfo.instagramHandle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5E5B55] sm:text-base">
                Novos drops, combinações de conjuntos, provadores reais e
                bastidores da coleção Wolf Strong direto no nosso perfil oficial.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#664D3A]"
                >
                  <Instagram className="h-4 w-4" />
                  Seguir {siteInfo.instagramHandle}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#E6E2DA] bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#664D3A]" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <a
                href={siteInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full max-w-[300px] overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]"
              >
                <div className="aspect-[9/14] w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={siteInfo.banners.instagram}
                    alt={`Wolf Strong no Instagram ${siteInfo.instagramHandle}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#E6E2DA] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#0B0B0D]">
                  <span>{siteInfo.instagramHandle}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#664D3A]" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BENEFITS STRIP + FAQ ACCORDION */}
      <section className="bg-[#F6F5F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Benefits Strip */}
          <div className="grid grid-cols-1 border border-[#E6E2DA] bg-[#FFFFFF] sm:grid-cols-2 lg:grid-cols-4">
            {siteInfo.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className={`p-6 ${
                  idx < siteInfo.benefits.length - 1
                    ? 'border-b border-[#E6E2DA] lg:border-b-0 lg:border-r'
                    : ''
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                  0{idx + 1} · Condição Oficial
                </span>
                <h3 className="mt-2 font-sans text-sm font-bold uppercase tracking-wide text-[#0B0B0D]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B55]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* FAQ 2-column block */}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Dúvidas Frequentes
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                Perguntas Sobre Compra, Troca e Grade
              </h2>

              <div className="mt-6 space-y-3">
                {siteInfo.faq.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="border border-[#E6E2DA] bg-[#FFFFFF]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-sm font-semibold text-[#0B0B0D]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#664D3A] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E6E2DA] px-5 py-4 text-sm leading-relaxed text-[#5E5B55]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border border-[#E6E2DA] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#5E5B55]">
                  Precisa confirmar medidas em cm ou prazo pelo CEP?
                </p>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#664D3A] hover:text-[#0B0B0D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {siteInfo.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#E6E2DA] bg-[#FFFFFF]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={siteInfo.banners.faq}
                    alt="Atendimento Wolf Strong"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-[#E6E2DA] bg-[#FFFFFF] px-5 py-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                    Suporte Direto
                  </span>
                  <p className="mt-0.5 text-xs text-[#5E5B55]">
                    Atendimento humano via WhatsApp{' '}
                    <strong className="text-[#0B0B0D]">
                      {siteInfo.whatsappDisplay}
                    </strong>{' '}
                    e checkout na loja oficial.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
