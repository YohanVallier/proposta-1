import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '../data/data';
import { filterAndSortProducts, getGenderLabel } from '../utils/catalog';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = ['Top', 'Conjunto', 'Legging', 'Dry Fit', 'Preto', 'Expresso', 'Masculino'];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return catalog.filter((p) => p.isFeatured && p.hasStock).slice(0, 6);
    }
    return filterAndSortProducts(catalog, { query, sort: 'featured' }).slice(0, 10);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B0B0D]/60 p-4 pt-12 backdrop-blur-sm sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar no catálogo Wolf Strong"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl border border-[#E6E2DA] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E6E2DA] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#664D3A]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por peça, categoria ou cor (ex: Conjunto, Legging, Azul Marinho)..."
            className="w-full bg-transparent text-sm text-[#0B0B0D] placeholder:text-[#5E5B55] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#5E5B55] hover:text-[#0B0B0D]"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E6E2DA] text-[#0B0B0D] transition-colors hover:bg-[#F6F5F0]"
            aria-label="Fechar busca"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E6E2DA] bg-[#F6F5F0] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E5B55]">
            Sugestões:
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border border-[#E6E2DA] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0B0B0D] transition-colors hover:border-[#664D3A] hover:text-[#664D3A]"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#664D3A]">
              {query.trim()
                ? `${results.length} resultado(s) encontrado(s)`
                : 'Destaques do catálogo'}
            </p>
            <Link
              to="/colecao/todos"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B0B0D] hover:text-[#664D3A]"
            >
              Ver todas as 28 peças <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="border border-[#E6E2DA] bg-[#F6F5F0] p-8 text-center">
              <p className="text-sm font-medium text-[#0B0B0D]">
                Nenhuma peça encontrada para &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-[#5E5B55]">
                Tente buscar por nome do modelo, categoria (Tops, Leggings) ou cor.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/produto/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-3.5 border border-[#E6E2DA] bg-[#FFFFFF] p-2.5 transition-colors hover:border-[#0B0B0D]"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#F6F5F0]">
                    <img
                      src={product.defaultImage}
                      alt={product.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#664D3A]">
                        {product.categoryLabel} · {getGenderLabel(product.gender)}
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-[#0B0B0D]">
                      {product.name}
                    </p>
                    <p className="truncate text-[11px] text-[#5E5B55]">
                      Cores: {product.availableColors.join(', ')}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {product.hasStock ? (
                        <>
                          <span className="text-sm font-bold text-[#0B0B0D]">
                            {product.priceFormatted}
                          </span>
                          <span className="text-[11px] font-medium text-[#664D3A]">
                            {product.pixPriceFormatted} no Pix
                          </span>
                          {product.isOnSale && product.discountPercent > 0 && (
                            <span className="bg-[#A61C1C] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              -{product.discountPercent}%
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="bg-[#E6E2DA] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5E5B55]">
                          Indisponível na loja
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
