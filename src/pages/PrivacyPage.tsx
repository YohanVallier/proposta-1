import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../data/data';

export default function PrivacyPage() {
  return (
    <div className="bg-[#F6F5F0]">
      <section className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#5E5B55] hover:text-[#0B0B0D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para Início
          </Link>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
            Transparência &amp; Identificação Oficial
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-6xl">
            Política de Privacidade
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6 border border-[#E6E2DA] bg-[#FFFFFF] p-6 sm:p-10">
          <div className="flex items-start gap-3 border border-[#664D3A]/30 bg-[#F6F5F0] p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
            <p className="text-sm leading-relaxed text-[#0B0B0D]">
              Esta vitrine editorial apresenta o catálogo da marca{' '}
              <strong>{siteInfo.brandName}</strong> (CNPJ{' '}
              <strong>{siteInfo.cnpj}</strong>). Nenhuma compra, cadastro de
              cartão ou coleta de dados pessoais é processada diretamente nesta
              página.
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#5E5B55]">
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                1. Redirecionamento para a Loja Oficial
              </h2>
              <p className="mt-1.5">
                Ao clicar em &ldquo;Comprar na Loja Oficial&rdquo; em qualquer
                peça do catálogo, você é direcionado para o ambiente oficial da{' '}
                <strong className="text-[#0B0B0D]">Wolf Strong</strong> em{' '}
                <a
                  href={siteInfo.officialStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#664D3A] underline underline-offset-4 hover:text-[#0B0B0D]"
                >
                  wolfstrong.com.br
                </a>
                , onde o checkout, cálculo de frete por CEP, pagamentos (Pix e
                cartões) e tratamento de dados pessoais ocorrem sob a política
                oficial da loja.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                2. Atendimento via WhatsApp e E-mail
              </h2>
              <p className="mt-1.5">
                O gerador de mensagem da página de contato monta o texto no seu
                próprio navegador e abre diretamente o canal oficial no WhatsApp{' '}
                <strong className="text-[#0B0B0D]">
                  {siteInfo.whatsappDisplay}
                </strong>
                . Você também pode entrar em contato pelo e-mail{' '}
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="font-semibold text-[#0B0B0D] underline underline-offset-4"
                >
                  {siteInfo.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0B0D]">
                3. Identificação do Controlador Oficial
              </h2>
              <ul className="mt-2 space-y-1">
                <li>
                  <strong className="text-[#0B0B0D]">Marca:</strong>{' '}
                  {siteInfo.brandName}
                </li>
                <li>
                  <strong className="text-[#0B0B0D]">CNPJ:</strong>{' '}
                  {siteInfo.cnpj}
                </li>
                <li>
                  <strong className="text-[#0B0B0D]">E-mail oficial:</strong>{' '}
                  {siteInfo.email}
                </li>
                <li>
                  <strong className="text-[#0B0B0D]">WhatsApp / Telefone:</strong>{' '}
                  {siteInfo.whatsappDisplay}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#E6E2DA] pt-6">
            <a
              href={siteInfo.officialPrivacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#664D3A]"
            >
              Ler Política Oficial em wolfstrong.com.br
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/contato"
              className="inline-flex items-center gap-2 border border-[#E6E2DA] bg-[#F6F5F0] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
            >
              Ir para Contato
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
