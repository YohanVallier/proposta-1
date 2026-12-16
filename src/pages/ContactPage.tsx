import {
  Building2,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { catalog, siteInfo } from '../data/data';
import { buildWhatsappGeneralUrl } from '../utils/catalog';

const SUBJECT_OPTIONS = [
  'Confirmar medidas em centímetros (cm)',
  'Disponibilidade de cor ou tamanho',
  'Dúvida sobre troca em até 7 dias',
  'Dúvida sobre frete ou pagamento via Pix',
  'Outro assunto',
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [notes, setNotes] = useState('');

  const composedMessage = [
    `Olá, equipe Wolf Strong!`,
    name.trim() ? `Meu nome é ${name.trim()}.` : null,
    `Assunto: ${subject}.`,
    selectedProduct ? `Peça de interesse: ${selectedProduct}.` : null,
    notes.trim() ? `Detalhes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join(' ');

  const whatsappHref = buildWhatsappGeneralUrl(composedMessage);

  const handleOpenWhatsapp = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#F6F5F0]">
      <section className="border-b border-[#E6E2DA] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
            Atendimento Direto Wolf Strong
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-6xl">
            Contato &amp; Suporte Oficial
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5B55] sm:text-base">
            Fale diretamente com a equipe Wolf Strong para confirmar medidas em
            centímetros, tirar dúvidas sobre peças, estoque, pagamentos ou
            solicitar troca em até 7 dias.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="border border-[#E6E2DA] bg-[#FFFFFF] p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Canais Confirmados
              </p>

              <div className="mt-5 space-y-5">
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 border border-[#E6E2DA] bg-[#F6F5F0] p-4 transition-colors hover:border-[#0B0B0D]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                      WhatsApp Oficial
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#664D3A]">
                      {siteInfo.whatsappDisplay}
                    </span>
                    <span className="mt-1 block text-xs text-[#5E5B55]">
                      Atendimento rápido para medidas, cores e pedidos
                    </span>
                  </div>
                </a>

                <a
                  href={siteInfo.phoneHref}
                  className="flex items-start gap-3.5 border border-[#E6E2DA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0B0B0D]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                      Telefone
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#0B0B0D]">
                      {siteInfo.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteInfo.email}`}
                  className="flex items-start gap-3.5 border border-[#E6E2DA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0B0B0D]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
                  <div className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                      E-mail
                    </span>
                    <span className="mt-0.5 block break-all text-sm font-medium text-[#0B0B0D]">
                      {siteInfo.email}
                    </span>
                  </div>
                </a>

                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 border border-[#E6E2DA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0B0B0D]"
                >
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                      Instagram
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#0B0B0D]">
                      {siteInfo.instagramHandle}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 border border-[#E6E2DA] bg-[#F6F5F0] p-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#664D3A]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]">
                      Identificação Empresarial
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#0B0B0D]">
                      {siteInfo.brandName} · CNPJ {siteInfo.cnpj}
                    </span>
                    <a
                      href={siteInfo.officialContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#664D3A] underline underline-offset-4 hover:text-[#0B0B0D]"
                    >
                      Página de contato na loja oficial
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive WhatsApp Message Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleOpenWhatsapp}
              className="border border-[#E6E2DA] bg-[#FFFFFF] p-6 sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#664D3A]">
                Gerador de Mensagem Direta
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#0B0B0D] sm:text-4xl">
                Montar Mensagem para WhatsApp
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5E5B55]">
                Preencha os campos abaixo para iniciar uma conversa já
                estruturada diretamente no WhatsApp oficial{' '}
                <strong className="text-[#0B0B0D]">
                  {siteInfo.whatsappDisplay}
                </strong>
                . Nenhum dado é armazenado em formulário externo.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como prefere ser chamado(a)"
                    className="mt-1.5 h-11 w-full border border-[#E6E2DA] bg-[#F6F5F0] px-3.5 text-sm text-[#0B0B0D] placeholder:text-[#5E5B55] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]"
                  >
                    Assunto
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 h-11 w-full border border-[#E6E2DA] bg-[#F6F5F0] px-3.5 text-sm text-[#0B0B0D] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    {SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-product"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]"
                  >
                    Peça do catálogo (opcional)
                  </label>
                  <select
                    id="contact-product"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="mt-1.5 h-11 w-full border border-[#E6E2DA] bg-[#F6F5F0] px-3.5 text-sm text-[#0B0B0D] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    <option value="">Selecionar peça (opcional)</option>
                    {catalog.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} — {p.priceFormatted}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0D]"
                  >
                    Sua dúvida ou tamanho desejado
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Gostaria de confirmar medidas em cm do tamanho M na cor Preto..."
                    className="mt-1.5 w-full border border-[#E6E2DA] bg-[#F6F5F0] p-3.5 text-sm text-[#0B0B0D] placeholder:text-[#5E5B55] focus:border-[#0B0B0D] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {/* Live preview */}
                <div className="border border-[#E6E2DA] bg-[#F6F5F0] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#664D3A]">
                    Prévia da mensagem
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#0B0B0D]">
                    {composedMessage}
                  </p>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#0B0B0D] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#664D3A]"
                >
                  <Send className="h-4 w-4" />
                  Abrir conversa no WhatsApp ({siteInfo.whatsappDisplay})
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
