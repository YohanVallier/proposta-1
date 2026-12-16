import {
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Search,
  X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { categories, siteInfo } from '../data/data';

interface LayoutProps {
  children: ReactNode;
  onOpenSearch: () => void;
  onOpenSizeGuide: () => void;
}

const NAV_ITEMS = [
  { label: 'Coleções', to: '/colecao/todos' },
  { label: 'Ofertas', to: '/colecao/ofertas', highlight: true },
  { label: 'Feminino', to: '/colecao/feminino' },
  { label: 'Masculino', to: '/colecao/masculino' },
  { label: 'Contato', to: '/contato' },
];

export default function Layout({
  children,
  onOpenSearch,
  onOpenSizeGuide,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F5F0] text-[#0B0B0D]">
      {/* Top Announcement Bar */}
      <div className="border-b border-[#0B0B0D] bg-[#0B0B0D] px-4 py-2 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.12em]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 uppercase">
            <span>
              <strong className="font-bold text-[#E6D3C1]">5% OFF</strong> NO PIX
            </span>
            <span className="hidden text-white/40 sm:inline">|</span>
            <span className="hidden sm:inline">FRETE GRÁTIS ACIMA DE R$30,00</span>
            <span className="hidden text-white/40 md:inline">|</span>
            <span className="hidden md:inline">TROCA EM ATÉ 7 DIAS</span>
          </div>
          <Link
            to="/colecao/ofertas"
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#E6D3C1] transition-colors hover:text-white"
          >
            Ver Ofertas (28% a 49% OFF)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E6E2DA] bg-[#F6F5F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Wolf Strong — Página inicial"
          >
            <img
              src={siteInfo.logo}
              alt="Wolf Strong"
              className="h-11 w-11 object-contain mix-blend-multiply"
            />
            <div className="leading-none">
              <span className="block font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                WOLF STRONG
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#664D3A]">
                Performance Editorial
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    isActive
                      ? 'text-[#0B0B0D] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#664D3A]'
                      : item.highlight
                        ? 'text-[#A61C1C] hover:text-[#0B0B0D]'
                        : 'text-[#5E5B55] hover:text-[#0B0B0D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-10 items-center gap-2 border border-[#E6E2DA] bg-[#FFFFFF] px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
              aria-label="Abrir busca"
            >
              <Search className="h-4 w-4 text-[#664D3A]" />
              <span className="hidden sm:inline">Buscar</span>
            </button>

            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="hidden h-10 items-center gap-1.5 border border-[#E6E2DA] bg-[#FFFFFF] px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] xl:inline-flex"
              aria-label="Abrir guia de tamanhos"
            >
              <Ruler className="h-3.5 w-3.5 text-[#664D3A]" />
              Tamanhos
            </button>

            <a
              href={siteInfo.officialStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-1.5 bg-[#0B0B0D] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#664D3A] sm:inline-flex"
            >
              Loja Oficial
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center border border-[#E6E2DA] bg-[#FFFFFF] text-[#0B0B0D] lg:hidden"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E6E2DA] bg-[#FFFFFF] px-4 py-5 lg:hidden">
            <nav aria-label="Navegação mobile" className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-[#E6E2DA] pb-2.5 text-sm font-semibold uppercase tracking-[0.14em] ${
                      isActive
                        ? 'text-[#664D3A]'
                        : item.highlight
                          ? 'text-[#A61C1C]'
                          : 'text-[#0B0B0D]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSizeGuide();
                }}
                className="flex items-center gap-2 border-b border-[#E6E2DA] pb-2.5 text-left text-sm font-semibold uppercase tracking-[0.14em] text-[#0B0B0D]"
              >
                <Ruler className="h-4 w-4 text-[#664D3A]" />
                Guia de Tamanhos
              </button>
              <a
                href={siteInfo.officialStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0B0B0D] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                Acessar Loja Oficial <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E6E2DA] bg-[#FFFFFF] text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={siteInfo.logo}
                  alt={siteInfo.brandName}
                  className="h-14 w-14 object-contain mix-blend-multiply"
                />
                <div>
                  <span className="block font-display text-3xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                    {siteInfo.brandName}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#664D3A]">
                    CNPJ {siteInfo.cnpj}
                  </span>
                </div>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5E5B55]">
                {siteInfo.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0B0B0D] bg-[#0B0B0D] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#664D3A] hover:border-[#664D3A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#E6E2DA] bg-[#F6F5F0] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#664D3A]" />
                  {siteInfo.instagramHandle}
                </a>
              </div>
            </div>

            {/* Categorias Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Categorias
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/colecao/${cat.slug}`}
                      className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/colecao/ofertas"
                    className="font-semibold text-[#A61C1C] transition-colors hover:text-[#0B0B0D]"
                  >
                    Ofertas Reais
                  </Link>
                </li>
              </ul>
            </div>

            {/* Institucional Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Institucional
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/colecao/todos"
                    className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Catálogo Completo
                  </Link>
                </li>
                <li>
                  <Link
                    to="/colecao/feminino"
                    className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Linha Feminina
                  </Link>
                </li>
                <li>
                  <Link
                    to="/colecao/masculino"
                    className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Linha Masculina
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="text-left text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Guia de Tamanhos
                  </button>
                </li>
                <li>
                  <Link
                    to="/contato"
                    className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Contato
                  </Link>
                </li>
                <li>
                  <Link
                    to="/politica-de-privacidade"
                    className="text-[#5E5B55] transition-colors hover:text-[#0B0B0D]"
                  >
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <a
                    href={siteInfo.officialStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0B0B0D] hover:text-[#664D3A]"
                  >
                    Loja Oficial
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Atendimento Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Atendimento Oficial
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#5E5B55]">
                <li>
                  <a
                    href={siteInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0B0B0D] transition-colors hover:text-[#664D3A]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#664D3A]" />
                    <span>WhatsApp: {siteInfo.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteInfo.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#0B0B0D]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#664D3A]" />
                    <span>{siteInfo.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-[#0B0B0D]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#664D3A]" />
                    <span>{siteInfo.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#0B0B0D]"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#664D3A]" />
                    <span>{siteInfo.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Payment & Shipping Badges */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-y border-[#E6E2DA] py-6 md:grid-cols-2">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5E5B55]">
                Formas de Pagamento na Loja Oficial
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {siteInfo.paymentBadges.map((badge, index) => (
                  <img
                    key={badge}
                    src={badge}
                    alt={`Meio de pagamento ${index + 1}`}
                    loading="lazy"
                    className="h-7 w-auto border border-[#E6E2DA] bg-[#FFFFFF] object-contain p-0.5"
                  />
                ))}
              </div>
            </div>
            <div className="md:text-right">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5E5B55]">
                Logística &amp; Envio
              </p>
              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                {siteInfo.shippingBadges.map((badge, index) => (
                  <img
                    key={badge}
                    src={badge}
                    alt={`Opção de envio ${index + 1}`}
                    loading="lazy"
                    className="h-8 w-auto border border-[#E6E2DA] bg-[#FFFFFF] object-contain p-1"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#5E5B55] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {siteInfo.brandName} · CNPJ {siteInfo.cnpj}.
              Compras concluídas com segurança em{' '}
              <a
                href={siteInfo.officialStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B0B0D] underline underline-offset-4 hover:text-[#664D3A]"
              >
                wolfstrong.com.br
              </a>
              .
            </p>
            <div className="flex items-center gap-4">
              <Link to="/politica-de-privacidade" className="hover:text-[#0B0B0D]">
                Privacidade
              </Link>
              <Link to="/contato" className="hover:text-[#0B0B0D]">
                Atendimento
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
