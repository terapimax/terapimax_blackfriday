import { createFileRoute } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Barcode,
  BedDouble,
  Brain,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock,
  CreditCard,
  Facebook,
  Flame,
  Footprints,
  Gift,
  Headset,
  HeartPulse,
  Instagram,
  Leaf,
  Lock,
  Moon,
  PersonStanding,
  Phone,
  Play,
  QrCode,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Sunrise,
  Truck,
  X,
  Zap,
} from "lucide-react";

import heroImg from "@/assets/hero-massager.webp";
import kitImg from "@/assets/upsell-cushion.webp";
import logoDarkImg from "@/assets/logo-terapimax-dark.webp";
import reflexologyMapImg from "@/assets/reflexology-map.png";
import detailAngleTopImg from "@/assets/detail-angle-top.jpg";
import detailCalfImg from "@/assets/detail-calf.webp";
import detailSofaImg from "@/assets/detail-sofa.jpg";
import detailAngleLowImg from "@/assets/detail-angle-low.jpg";
import detailBackImg from "@/assets/detail-back.jpg";
import { pad2, useCountdown, type Countdown } from "@/hooks/use-countdown";
import {
  BLACK_FRIDAY_ENDS_AT,
  BLACK_FRIDAY_ENDS_LABEL,
  GENERAL_WHATSAPP_URL,
  KIT_EXTRA_PER_MONTH,
  MAX_PIX_DISCOUNT,
  OFFERS,
  OFFER_LIST,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
  formatBRL,
  formatCents,
  orderWhatsappUrl,
  pixDiscountPercent,
  pixSavings,
  trackWhatsAppClick,
  type Offer,
} from "@/lib/campaign";

export const Route = createFileRoute("/")({
  head: () => ({
    // a foto do hero é o maior elemento da primeira tela: começa a baixar antes de tudo
    links: [{ rel: "preload", as: "image", href: heroImg, type: "image/webp" }],
  }),
  component: Index,
});

const MASSAGEADOR = OFFERS.massageador;
const DARK_TEXT = "text-[oklch(0.17_0.015_240)]";

type IconType = ComponentType<{ className?: string }>;

function Index() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <div className="min-h-screen overflow-x-clip bg-background pb-24 text-foreground md:pb-0">
      <PromoBar />
      <Nav />
      <main>
        <Hero onCta={openModal} />
        <Ribbons />
        <PainCheck />
        <Benefits onCta={openModal} />
        <Timeline />
        <Reflexology />
        <ProductGallery />
        <Videos />
        <Testimonials />
        <Cushion onCta={openModal} />
        <BeforeAfter />
        <Savings onCta={openModal} />
        <Offers />
        <Guarantee />
        <FAQ />
        <FinalCTA onCta={openModal} />
      </main>
      <Footer />
      <StickyMobileCTA onCta={openModal} />
      <WhatsAppFloat />
      <SelectionModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  );
}

/* ================================================================
 * Barra de urgência + navegação
 * ================================================================ */
function PromoBar() {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-9 bg-hot-gradient text-white sm:h-10">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-center gap-2 px-3 text-[13px] font-semibold sm:gap-3 sm:text-sm">
        <Flame className="h-4 w-4 shrink-0" aria-hidden />
        <span className="font-extrabold uppercase tracking-[0.14em]">
          Black Friday<span className="hidden sm:inline"> Terapimax</span>
        </span>
        <span aria-hidden className="opacity-50">
          •
        </span>
        {t?.expired ? (
          <span>Condições especiais por tempo limitado</span>
        ) : (
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="hidden sm:inline">Últimos dias · termina em</span>
            <span className="sm:hidden">termina em</span>
            <InlineCountdown t={t} />
          </span>
        )}
      </div>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    ["#beneficios", "Benefícios"],
    ["#como", "Como usar"],
    ["#videos", "Reações"],
    ["#ofertas", "Ofertas"],
    ["#faq", "Dúvidas"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-9 z-50 transition-all duration-300 sm:top-10 ${scrolled ? "py-2" : "py-3 md:py-4"}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-3 py-2 transition-all duration-300 sm:px-4 ${
            scrolled ? "glass shadow-elevated" : "border border-transparent"
          }`}
        >
          <a href="#topo" aria-label="Terapimax — voltar ao início">
            <img
              src={logoDarkImg}
              alt="Terapimax — Cuide do seu corpo, você mora nele"
              width={720}
              height={160}
              className="h-9 w-auto md:h-10"
            />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-ink-muted md:flex">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#ofertas"
            className="btn-shine inline-flex items-center gap-1.5 rounded-full bg-hot-gradient px-4 py-2 text-sm font-bold text-white shadow-glow-hot transition hover:brightness-110 sm:px-5 sm:py-2.5"
          >
            <Gift className="h-4 w-4" /> Ver ofertas
          </a>
        </div>
      </div>
    </header>
  );
}

/* ================================================================
 * Hero
 * ================================================================ */
function Hero({ onCta }: { onCta: () => void }) {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  const seals: { icon: IconType; label: string }[] = [
    { icon: ShieldCheck, label: "12 meses de garantia" },
    { icon: Zap, label: "Bivolt 110V / 220V" },
    { icon: Truck, label: "Envio para todo o Brasil" },
    { icon: QrCode, label: "Desconto no Pix" },
  ];

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-hero pb-14 pt-28 sm:pt-36 md:pb-24 md:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-x-10 gap-y-8 px-4 lg:grid-cols-[1.08fr_1fr]">
        {/* Gancho — no celular vem antes da foto */}
        <div className="animate-rise lg:col-start-1 lg:row-start-1 lg:self-end">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-pink/40 bg-brand-pink/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[oklch(0.86_0.1_358)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-pink opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-pink" />
            </span>
            Black Friday · últimos dias
          </span>
          <h1 className="mt-5 text-balance font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.3rem]">
            Chega de terminar o dia com os pés doendo e as{" "}
            <span className="text-gradient-brand">pernas pesadas.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-muted sm:text-lg">
            O Terapimax faz <strong className="font-semibold text-ink">reflexologia podal</strong>{" "}
            na planta dos pés e massageia as panturrilhas, com calor relaxante. Bastam 15 minutos no
            sofá para aliviar o cansaço, ajudar a circulação e deixar o estresse ir embora.
          </p>
        </div>

        {/* Produto */}
        <div className="relative animate-rise [animation-delay:150ms] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto flex min-h-[300px] max-w-[580px] items-center justify-center sm:min-h-[420px]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center font-display text-[25vw] font-extrabold uppercase leading-[0.82] tracking-tighter text-outline sm:text-[150px] lg:text-[156px]"
            >
              <span>Black</span>
              <span>Friday</span>
            </div>
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[62%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[80px]"
            />
            <img
              src={heroImg}
              alt="Massageador de pés Terapimax com controle remoto"
              width={1024}
              height={593}
              fetchPriority="high"
              className="relative w-full animate-float drop-shadow-premium"
            />
            <DiscountSticker className="absolute -top-3 right-0 sm:right-2 lg:-right-3" />
            <div className="glass absolute -bottom-4 left-0 rounded-2xl px-4 py-3 shadow-elevated sm:left-2">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-hot-gradient text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-ink-muted">
                    {t?.expired ? "Condições especiais" : "A oferta termina em"}
                  </div>
                  {!t?.expired && <InlineCountdown t={t} className="text-lg text-ink" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preço + CTA */}
        <div className="animate-rise [animation-delay:250ms] lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:inline-flex lg:mt-0">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[oklch(0.82_0.13_358)]">
                Preço de Black Friday
              </div>
              <div className="mt-0.5 font-display text-2xl font-extrabold sm:text-3xl">
                {MASSAGEADOR.installments}x de {formatBRL(MASSAGEADOR.installmentValue)}{" "}
                <span className="text-base font-semibold text-ink-muted">sem juros</span>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/10 sm:block" />
            <div className="text-[15px] text-ink-muted">
              ou <strong className="text-lg text-brand">{formatBRL(MASSAGEADOR.pix)}</strong> no Pix
              <span className="block text-xs">economize {formatBRL(pixSavings(MASSAGEADOR))}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta onClick={onCta}>Quero meu alívio com desconto</PrimaryCta>
            <a
              href="#videos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold transition hover:bg-white/10"
            >
              <Play className="h-4 w-4 fill-current" /> Ver reações reais
            </a>
          </div>

          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink-muted sm:flex sm:flex-wrap sm:gap-x-6">
            {seals.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-brand" /> {label}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <Stars />
            <span className="text-sm text-ink-muted">
              Aprovado por profissionais de beleza e podologia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DiscountSticker({ className = "" }: { className?: string }) {
  const pathId = `sticker-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div className={className}>
      <div
        className="relative grid h-24 w-24 place-items-center sm:h-32 sm:w-32"
        role="img"
        aria-label={`Até ${MAX_PIX_DISCOUNT}% de desconto no Pix`}
      >
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 h-full w-full animate-spin-slow"
          aria-hidden
        >
          <defs>
            <path id={pathId} d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <circle
            cx="60"
            cy="60"
            r="59"
            fill="oklch(0.12 0.012 255)"
            stroke="oklch(1 0 0 / 0.14)"
          />
          <text
            fill="white"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="2"
            className="font-display uppercase"
          >
            <textPath href={`#${pathId}`} textLength="292" lengthAdjust="spacing">
              BLACK FRIDAY • BLACK FRIDAY •
            </textPath>
          </text>
        </svg>
        <div className="relative grid h-[62%] w-[62%] -rotate-12 place-items-center rounded-full bg-hot-gradient text-center text-white shadow-glow-hot">
          <div className="leading-none">
            <div className="text-[9px] font-bold uppercase sm:text-[10px]">até</div>
            <div className="font-display text-xl font-extrabold sm:text-3xl">
              {MAX_PIX_DISCOUNT}%
            </div>
            <div className="text-[9px] font-bold uppercase sm:text-[10px]">off no Pix</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Fitas cruzadas de Black Friday */
const RIBBON_ITEMS = [
  "Black Friday Terapimax",
  "Últimos dias",
  "10x sem juros",
  "Desconto no Pix",
  "Envio para todo o Brasil",
  "12 meses de garantia",
];

function RibbonRow({ reverse = false }: { reverse?: boolean }) {
  const loop = [...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS];
  return (
    <div className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee-fast"}`}>
      {loop.map((item, i) => (
        <span
          key={i}
          className="flex shrink-0 items-center gap-5 pr-5 font-display text-sm font-extrabold uppercase tracking-[0.16em] md:text-base"
        >
          {item}
          <Sparkles className="h-4 w-4 opacity-80" />
        </span>
      ))}
    </div>
  );
}

function Ribbons() {
  return (
    <div aria-hidden className="relative z-10 overflow-hidden py-10">
      <div className={`-mx-6 rotate-[1.6deg] bg-[oklch(0.96_0.005_255)] py-2.5 ${DARK_TEXT}`}>
        <RibbonRow reverse />
      </div>
      <div className="relative -mx-6 -mt-4 -rotate-[1.6deg] bg-hot-gradient py-3 text-white shadow-glow-hot">
        <RibbonRow />
      </div>
    </div>
  );
}

/* ================================================================
 * Você se identifica? — checklist interativo
 * ================================================================ */
const PAINS: { icon: IconType; text: string; back?: boolean }[] = [
  { icon: Footprints, text: "Pés doloridos e cansados no fim do dia" },
  { icon: Activity, text: "Pernas pesadas, inchadas ou má circulação" },
  { icon: Briefcase, text: "Passo muitas horas em pé ou sentado(a)" },
  { icon: Sunrise, text: "Dor na sola do pé ao levantar (fascite plantar)" },
  { icon: Zap, text: "Dor que desce pela perna (nervo ciático)" },
  { icon: HeartPulse, text: "Dores pelo corpo por causa da fibromialgia" },
  { icon: Brain, text: "Estresse, ansiedade e dificuldade para relaxar" },
  { icon: PersonStanding, text: "Dor na lombar, na coluna ou no pescoço", back: true },
];

function PainCheck() {
  const [selected, setSelected] = useState<number[]>([]);
  const toggle = (i: number) =>
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const count = selected.length;
  const hasBackPain = selected.some((i) => PAINS[i].back);

  return (
    <section id="identifica" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Você se identifica?"
          title="Seu corpo vive pedindo uma pausa?"
          sub="Toque nos itens que fazem parte do seu dia a dia."
        />
        <div className="reveal mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map(({ icon: Icon, text }, i) => {
            const on = selected.includes(i);
            return (
              <button
                key={text}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(i)}
                className={`group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition duration-200 active:scale-[0.98] ${
                  on
                    ? "border-brand/70 bg-brand/10 shadow-glow"
                    : "border-white/10 bg-surface-2/60 hover:border-white/25 hover:bg-surface-2"
                }`}
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${
                    on ? `bg-brand ${DARK_TEXT}` : "bg-white/5 text-brand"
                  }`}
                >
                  {on ? (
                    <Check className="h-5 w-5" strokeWidth={3} />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </span>
                <span
                  className={`text-[15px] font-medium leading-snug ${on ? "text-ink" : "text-ink-muted group-hover:text-ink"}`}
                >
                  {text}
                </span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-8">
          {count === 0 ? (
            <p className="text-center text-ink-muted">
              👆 Toque em pelo menos um item para ver a nossa recomendação.
            </p>
          ) : (
            <div className="mx-auto flex max-w-3xl animate-rise flex-col items-center gap-4 rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/10 to-transparent p-6 text-center md:p-8">
              <p className="text-lg leading-relaxed md:text-xl">
                <strong>
                  Você marcou {count} {count === 1 ? "item" : "itens"}.
                </strong>{" "}
                O Terapimax foi pensado para dias assim: 15 minutos de alívio, todos os dias, sem
                sair de casa.
              </p>
              {hasBackPain && (
                <p className="text-[15px] text-ink-muted">
                  Como você também sente dor nas costas, a opção mais indicada é o{" "}
                  <strong className="text-[oklch(0.84_0.12_358)]">Kit Alívio Completo</strong>{" "}
                  (massageador de pés + almofada massageadora).
                </p>
              )}
              <a
                href="#ofertas"
                className="btn-shine mt-1 inline-flex items-center gap-2 rounded-full bg-hot-gradient px-6 py-3.5 font-bold text-white shadow-glow-hot transition hover:-translate-y-0.5"
              >
                Ver minha oferta de Black Friday <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-ink-muted/80">
          O Terapimax não é tratamento médico e não cura doenças: ele ajuda a aliviar o desconforto
          e a relaxar.
        </p>
      </div>
    </section>
  );
}

/* ================================================================
 * Benefícios
 * ================================================================ */
function Benefits({ onCta }: { onCta: () => void }) {
  const items: { icon: IconType; title: string; text: string }[] = [
    {
      icon: Footprints,
      title: "Alívio para pés doloridos",
      text: "Massagem envolvente na planta dos pés, onde o peso do dia mais se acumula.",
    },
    {
      icon: Activity,
      title: "Pernas leves de novo",
      text: "O estímulo da massagem ajuda a ativar a circulação e reduz a sensação de pernas pesadas e inchadas.",
    },
    {
      icon: Flame,
      title: "Calor que relaxa",
      text: "O aquecimento suave solta a musculatura e deixa cada sessão ainda mais gostosa.",
    },
    {
      icon: Leaf,
      title: "Menos estresse",
      text: "Quinze minutos só seus para desacelerar a mente e soltar a tensão acumulada.",
    },
    {
      icon: Moon,
      title: "Noites mais tranquilas",
      text: "Use antes de dormir: com o corpo relaxado, fica mais fácil descansar.",
    },
    {
      icon: BedDouble,
      title: "Panturrilhas também",
      text: "Deitado na cama ou no chão, apoie as pernas no aparelho e massageie as panturrilhas.",
    },
  ];

  return (
    <section id="beneficios" className="border-t border-white/5 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Benefícios"
          title={
            <>
              15 minutos por dia. <br className="hidden sm:block" />
              O&nbsp;corpo inteiro agradece.
            </>
          }
          sub="Massagem, calor e reflexologia trabalhando juntos, todos os dias, no conforto da sua casa."
        />
        <div className="reveal mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="card-dark group rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/40"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-[oklch(0.17_0.015_240)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 flex flex-col items-center gap-3 text-center">
          <PrimaryCta onClick={onCta}>Quero sentir esse alívio</PrimaryCta>
          <p className="text-sm text-ink-muted">
            Black Friday: {MASSAGEADOR.installments}x de {formatBRL(MASSAGEADOR.installmentValue)}{" "}
            sem juros · até {MAX_PIX_DISCOUNT}% off no Pix
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Como usar
 * ================================================================ */
function Timeline() {
  const steps = [
    {
      n: "01",
      emoji: "🛋️",
      t: "Sente-se com conforto",
      d: "No sofá, na poltrona ou na cama. É bivolt: é só ligar na tomada.",
    },
    {
      n: "02",
      emoji: "🦶",
      t: "Encaixe os pés",
      d: "A cavidade anatômica envolve os pés por completo, do calcanhar aos dedos.",
    },
    {
      n: "03",
      emoji: "🎛️",
      t: "Escolha o modo",
      d: "3 modos e intensidade ajustável, no painel touch ou no controle remoto.",
    },
    {
      n: "04",
      emoji: "🔥",
      t: "Ligue o calor",
      d: "O aquecimento suave deixa a massagem ainda mais relaxante.",
    },
    {
      n: "05",
      emoji: "😌",
      t: "Panturrilhas também",
      d: "Deitado na cama ou no chão, apoie as pernas e massageie as panturrilhas.",
    },
  ];

  return (
    <section id="como" className="relative overflow-hidden border-t border-white/5 py-20 md:py-28">
      <div
        aria-hidden
        className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[110px]"
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Como usar"
          title="Fácil como ligar a TV"
          sub="Sem instalação e sem complicação. Em menos de um minuto você já está relaxando."
        />

        {/* Desktop / tablet */}
        <div className="reveal relative mt-14 hidden md:block">
          <div className="absolute left-[10%] right-[10%] top-8 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
          <div className="grid grid-cols-5 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="group relative text-center">
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-surface-2 text-3xl shadow-soft transition group-hover:-translate-y-1 group-hover:border-brand/50">
                  {s.emoji}
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-hot-gradient text-[10px] font-extrabold text-white">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Celular */}
        <div className="mt-12 space-y-3 md:hidden">
          {steps.map((s) => (
            <div
              key={s.n}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface-2/70 p-4"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-2xl">
                {s.emoji}
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-hot-gradient text-[9px] font-extrabold text-white">
                  {s.n}
                </span>
              </div>
              <div className="flex-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand">
                  Passo {s.n}
                </div>
                <h3 className="mt-0.5 text-lg font-bold">{s.t}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Reflexologia podal (mapa dos pés com pulsos de luz)
 * ================================================================ */
// posição (%) de cada ponto luminoso do mapa — medida direto na imagem
const REFLEX_POINTS: [number, number][] = [
  [28.9, 25.6],
  [70.7, 25.2],
  [13.6, 33.6],
  [86.4, 33.0],
  [33.9, 41.6],
  [66.3, 41.2],
  [18.9, 58.7],
  [80.7, 58.5],
  [26.7, 75.2],
  [72.2, 75.5],
];

function Reflexology() {
  const items = [
    {
      title: "Relaxamento profundo",
      text: "O estímulo dos pontos reflexos acalma a mente e solta as tensões do corpo.",
    },
    {
      title: "Alívio do cansaço",
      text: "Menos sensação de pernas pesadas depois de um dia longo.",
    },
    {
      title: "Circulação ativada",
      text: "A massagem ajuda a estimular o fluxo sanguíneo nos pés e nas pernas.",
    },
    {
      title: "Bem-estar e bom humor",
      text: "Um momento de prazer que melhora o humor e a disposição.",
    },
    { title: "Sono mais tranquilo", text: "Relaxar antes de dormir ajuda o corpo a desacelerar." },
    {
      title: "Autocuidado diário",
      text: "Uma sessão de spa por dia, sem agendar e sem sair de casa.",
    },
  ];

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Reflexologia podal"
          title="Por que massagear os pés relaxa o corpo inteiro?"
          sub="A reflexologia é uma técnica milenar que estimula pontos da planta dos pés. Segundo essa prática, cada região do pé se conecta a uma parte do corpo, por isso uma boa massagem nos pés relaxa muito além deles."
        />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="reveal relative flex justify-center lg:col-span-5">
            <div
              aria-hidden
              className="absolute inset-0 m-auto h-[80%] w-[80%] rounded-full bg-brand/25 blur-[90px]"
            />
            <div className="relative animate-float">
              <img
                src={reflexologyMapImg}
                alt="Mapa de reflexologia podal com os pontos de estímulo na planta dos pés"
                width={292}
                height={352}
                loading="lazy"
                className="relative block w-[250px] drop-shadow-[0_20px_40px_oklch(0.6_0.15_240/0.35)] md:w-[300px]"
              />
              {REFLEX_POINTS.map(([x, y], i) => (
                <span
                  key={i}
                  aria-hidden
                  className="absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[oklch(0.85_0.14_65)] animate-ping-slow motion-reduce:hidden"
                  style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${(i % 5) * 0.55}s` }}
                />
              ))}
            </div>
          </div>
          <div className="reveal grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {items.map(({ title, text }) => (
              <div
                key={title}
                className="card-dark flex flex-col gap-2 rounded-2xl p-5 transition hover:border-brand/40"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-ink-muted/80">
          A reflexologia é uma prática integrativa de bem-estar e não substitui o acompanhamento
          médico.
        </p>
      </div>
    </section>
  );
}

/* ================================================================
 * Galeria
 * ================================================================ */
function ProductGallery() {
  const images = [
    {
      src: detailAngleTopImg,
      title: "Painel digital touch",
      desc: "Escolha entre 3 modos de massagem, ajuste a intensidade e ligue o calor com um toque. Acompanha controle remoto.",
      span: "lg:col-span-3",
      aspect: "aspect-[16/11]",
    },
    {
      src: detailCalfImg,
      title: "Massagem nas panturrilhas",
      desc: "Deitado na cama ou no chão, apoie as pernas e relaxe também as panturrilhas.",
      span: "lg:col-span-3",
      aspect: "aspect-[16/11]",
    },
    {
      src: detailSofaImg,
      title: "Combina com a sua casa",
      desc: "Discreto e elegante: fica perfeito ao lado do sofá ou da cama.",
      span: "lg:col-span-2",
      aspect: "aspect-[4/3]",
    },
    {
      src: detailAngleLowImg,
      title: "Ergonomia envolvente",
      desc: "Cavidade anatômica que envolve os pés por completo, como as mãos de um terapeuta.",
      span: "lg:col-span-2",
      aspect: "aspect-[4/3]",
    },
    {
      src: detailBackImg,
      title: "Acabamento premium",
      desc: "Design minimalista na cor branca, bonito em qualquer ambiente.",
      span: "md:col-span-2 lg:col-span-2",
      aspect: "aspect-[4/3]",
    },
  ];

  return (
    <section id="galeria" className="border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Detalhes"
          title="Pensado em cada detalhe para o seu conforto"
          sub="Imagens reais do Massageador de Pés Terapimax."
        />
        <div className="reveal mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {images.map((img) => (
            <figure
              key={img.title}
              className={`card-dark group overflow-hidden rounded-[1.75rem] p-3 transition duration-300 hover:-translate-y-1 hover:border-brand/40 ${img.span}`}
            >
              <div className={`relative overflow-hidden rounded-2xl bg-surface-3 ${img.aspect}`}>
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="px-3 pb-2 pt-4">
                <h3 className="text-lg font-bold">{img.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{img.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Vídeos — reações reais
 * ================================================================ */
interface VideoItem {
  id: number;
  src: string;
  poster: string;
  title: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: 1,
    src: "/videos/reflexologia_podal (1).mp4",
    poster: "/videos/thumbs/reflexologia_podal (1).jpg",
    title: "Depoimento Luciane",
  },
  {
    id: 2,
    src: "/videos/reflexologia_podal (2).mp4",
    poster: "/videos/thumbs/reflexologia_podal (2).jpg",
    title: "Pausa para relaxar no salão",
  },
  {
    id: 3,
    src: "/videos/reflexologia_podal (3).mp4",
    poster: "/videos/thumbs/reflexologia_podal (3).jpg",
    title: "Uso em casa, no dia a dia",
  },
  {
    id: 4,
    src: "/videos/reflexologia_podal (4).mp4",
    poster: "/videos/thumbs/reflexologia_podal (4).jpg",
    title: "Relaxamento no estande Terapimax",
  },
  {
    id: 5,
    src: "/videos/reflexologia_podal (5).mp4",
    poster: "/videos/thumbs/reflexologia_podal (5).jpg",
    title: "A massagem em detalhes",
  },
  {
    id: 6,
    src: "/videos/reflexologia_podal (6).mp4",
    poster: "/videos/thumbs/reflexologia_podal (6).jpg",
    title: "“Eu experimentei”",
  },
  {
    id: 7,
    src: "/videos/reflexologia_podal (7).mp4",
    poster: "/videos/thumbs/reflexologia_podal (7).jpg",
    title: "“Comprei aqui”",
  },
  {
    id: 8,
    src: "/videos/adriana_prova_social.mp4",
    poster: "/videos/thumbs/adriana_prova_social.jpg",
    title: "Depoimento Adriana",
  },
  {
    id: 9,
    src: "/videos/anderson.mp4",
    poster: "/videos/thumbs/anderson.jpg",
    title: "Depoimento Anderson",
  },
  {
    id: 10,
    src: "/videos/campanha_almofada.mp4",
    poster: "/videos/thumbs/campanha_almofada.jpg",
    title: "Almofada massageadora",
  },
  {
    id: 11,
    src: "/videos/whatsapp_2025_01_09.mp4",
    poster: "/videos/thumbs/whatsapp_2025_01_09.jpg",
    title: "Depoimento de cliente",
  },
  {
    id: 12,
    src: "/videos/whatsapp_2026_04_30.mp4",
    poster: "/videos/thumbs/whatsapp_2026_04_30.jpg",
    title: "Aprovado por profissionais",
  },
  {
    id: 13,
    src: "/videos/testemunho_marcos.mp4",
    poster: "/videos/thumbs/testemunho_marcos.jpg",
    title: "Depoimento Marcos",
  },
  {
    id: 14,
    src: "/videos/whatsapp_2025_01_05.mp4",
    poster: "/videos/thumbs/whatsapp_2025_01_05.jpg",
    title: "Relaxamento na hora",
  },
];

function Videos() {
  const [active, setActive] = useState<VideoItem | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => {
      setCanLeft(el.scrollLeft > 5);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: (dir === "left" ? -1 : 1) * el.clientWidth * 0.75, behavior: "smooth" });
  };

  const navBtn = (enabled: boolean) =>
    `flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 transition ${
      enabled ? "hover:bg-white/15" : "cursor-not-allowed opacity-35"
    }`;

  return (
    <section
      id="videos"
      className="relative overflow-hidden border-t border-white/5 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
              Reações reais
            </div>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold leading-tight md:text-[2.75rem]">
              Veja quem já experimentou
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Gente de verdade sentindo o Terapimax em feiras, salões e em casa. Toque para
              assistir.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canLeft}
              className={navBtn(canLeft)}
              aria-label="Vídeos anteriores"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canRight}
              className={navBtn(canRight)}
              aria-label="Próximos vídeos"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-6"
        >
          {VIDEOS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActive(v)}
              aria-label={`Assistir: ${v.title}`}
              className="group relative aspect-[9/16] w-[250px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-black text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand/50 sm:w-[270px]"
            >
              <img
                src={v.poster}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-90 brightness-[0.8] transition duration-500 group-hover:scale-105 group-hover:brightness-[0.65]"
              />
              <span className="absolute inset-0 z-10 flex items-center justify-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white/95 shadow-glow transition group-hover:scale-110">
                  <span
                    className="absolute inset-0 rounded-full bg-white/60 animate-wa-ring"
                    aria-hidden
                  />
                  <Play className="relative h-6 w-6 translate-x-0.5 fill-brand-pink text-brand-pink" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-brand">
                  Reação #{v.id}
                </span>
                <span className="mt-1 block text-[15px] font-semibold leading-snug text-white">
                  {v.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={() => setActive(null)}
          />
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            aria-label="Fechar vídeo"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative z-10 flex aspect-[9/16] max-h-[85vh] w-full max-w-sm animate-rise items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black shadow-elevated">
            <video
              src={active.src}
              poster={active.poster}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/* ================================================================
 * Prova social
 * ================================================================ */
function Testimonials() {
  const items = [
    {
      n: "Ana Beatriz",
      c: "São Paulo, SP",
      t: "Aumentei R$ 2.800 no faturamento em 30 dias. Minhas clientes amaram.",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      n: "Camila Rocha",
      c: "Curitiba, PR",
      t: "Minha agenda ficou lotada. Virou o diferencial do meu estúdio.",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      n: "Juliana Alves",
      c: "Rio de Janeiro, RJ",
      t: "As clientes filmam stories toda vez. Marketing orgânico total.",
      avatar:
        "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      n: "Patrícia Lima",
      c: "Belo Horizonte, MG",
      t: "Comecei a cobrar +R$ 30 no protocolo e ninguém questiona.",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      n: "Fernanda Souza",
      c: "Porto Alegre, RS",
      t: "O nível de indicação triplicou. Melhor investimento do ano.",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      n: "Renata Duarte",
      c: "Salvador, BA",
      t: "Meu salão virou referência de atendimento premium na região.",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200&h=200",
    },
  ];

  return (
    <section id="depoimentos" className="border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Prova social"
          title="Aprovado por quem entende de cuidado"
          sub="Salões, podólogas e estúdios de todo o Brasil usam o Terapimax para encantar as clientes, e cobram por essa experiência. Na Black Friday, você leva o mesmo cuidado para a sua casa."
        />
      </div>
      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) =>
            items.map((it) => (
              <figure
                key={`${copy}-${it.n}`}
                aria-hidden={copy === 1 || undefined}
                className="mr-5 w-[320px] shrink-0 rounded-3xl border border-white/10 bg-surface-2/70 p-6 shadow-soft"
              >
                <Quote className="h-6 w-6 text-brand/60" />
                <blockquote className="mt-3 text-[15px] leading-relaxed">“{it.t}”</blockquote>
                <div className="mt-4">
                  <Stars />
                </div>
                <figcaption className="mt-4 flex items-center gap-3">
                  <img
                    src={it.avatar}
                    alt={it.n}
                    loading="lazy"
                    className="h-11 w-11 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold">{it.n}</div>
                    <div className="text-xs text-ink-muted">{it.c}</div>
                  </div>
                </figcaption>
              </figure>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Almofada massageadora
 * ================================================================ */
function Cushion({ onCta }: { onCta: () => void }) {
  const items: { icon: IconType; t: string; d: string }[] = [
    {
      icon: Flame,
      t: "Esquenta de verdade",
      d: "Calor gostoso que relaxa a musculatura tensionada.",
    },
    { icon: Sun, t: "Luz infravermelha", d: "Ajuda a ativar a circulação na região massageada." },
    {
      icon: CircleDot,
      t: "Esferas massageadoras",
      d: "Movimentos que soltam os nós de tensão das costas.",
    },
    {
      icon: PersonStanding,
      t: "Lombar, coluna e cervical",
      d: "Use nas costas, no pescoço ou nas pernas.",
    },
  ];

  return (
    <section
      id="almofada"
      className="relative overflow-hidden border-t border-white/5 bg-surface py-20 md:py-28"
    >
      <div
        aria-hidden
        className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-heat/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="reveal grid items-center gap-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-surface-2/50 p-6 shadow-elevated md:p-12 lg:grid-cols-2">
          <div className="relative order-2 flex items-center justify-center lg:order-1">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.19_45/0.35)] blur-[70px] animate-glow"
            />
            <img
              src={kitImg}
              alt="Almofada massageadora Terapimax com aquecimento e luz infravermelha, ao lado do massageador de pés"
              width={1024}
              height={629}
              loading="lazy"
              className="relative w-full max-w-[540px] animate-float drop-shadow-premium"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-heat/40 bg-heat/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[oklch(0.86_0.12_60)]">
              <Flame className="h-3.5 w-3.5" /> Para as costas
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight md:text-[2.6rem]">
              E aquela dor na lombar, na coluna e no pescoço?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              A <strong className="text-ink">Almofada Massageadora Terapimax</strong> fica bem
              quentinha e tem luz infravermelha, que ajuda a ativar a circulação e aliviar a tensão
              das costas. Perfeita no sofá, na cama ou na cadeira do escritório.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {items.map(({ icon: Icon, t, d }) => (
                <div
                  key={t}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-heat/15 text-heat">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold">{t}</div>
                    <div className="mt-0.5 text-sm leading-relaxed text-ink-muted">{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-heat/30 bg-heat/10 p-4 text-[15px] leading-relaxed">
              <span className="font-bold text-[oklch(0.88_0.12_60)]">No Kit Alívio Completo,</span>{" "}
              a almofada sai por só <strong>+ {formatBRL(KIT_EXTRA_PER_MONTH)} por mês</strong>.
              Alívio dos pés à cervical.
            </div>
            <PrimaryCta onClick={onCta} className="mt-7 w-full sm:w-auto">
              Quero o Kit Alívio Completo
            </PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Antes e depois
 * ================================================================ */
function BeforeAfter() {
  const before = [
    "Pés doloridos no fim do dia",
    "Pernas pesadas e inchadas",
    "Tensão e estresse acumulados",
    "Dificuldade para relaxar à noite",
    "Gastos com sessões avulsas",
  ];
  const after = [
    "Pés leves e relaxados",
    "Sensação de pernas descansadas",
    "Corpo solto e mente tranquila",
    "Um ritual gostoso antes de dormir",
    "Spa em casa, todos os dias",
  ];

  return (
    <section className="border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="Antes e depois" title="O que muda na sua rotina" />
        <div className="reveal mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-surface-2/50 p-8">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">Antes</div>
            <h3 className="mt-2 text-2xl font-bold text-ink-muted">Sem o Terapimax</h3>
            <ul className="mt-6 space-y-3.5">
              {before.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[17px] text-ink-muted">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/5">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-br from-[oklch(0.3_0.05_190)] to-surface-2 p-8 shadow-glow">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/25 blur-3xl"
            />
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Depois</div>
              <h3 className="mt-2 text-2xl font-bold">Com 15 minutos de Terapimax por dia</h3>
              <ul className="mt-6 space-y-3.5">
                {after.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[17px]">
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand ${DARK_TEXT}`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Simulador de economia
 * ================================================================ */
function Savings({ onCta }: { onCta: () => void }) {
  const [sessions, setSessions] = useState(4);
  const [price, setPrice] = useState(100);
  const monthly = sessions * price;
  const yearly = monthly * 12;
  const animated = useAnimatedNumber(yearly);
  const product = MASSAGEADOR.pix;
  const months = Math.ceil(product / monthly);
  const payback =
    product <= monthly
      ? "em menos de 1 mês"
      : `em cerca de ${months} ${months === 1 ? "mês" : "meses"}`;
  const max = Math.max(yearly, product);

  return (
    <section id="economia" className="border-t border-white/5 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Faça as contas"
          title="Quanto custa cuidar dos seus pés fora de casa?"
          sub="Compare com sessões de massagem ou reflexologia em clínica. Ajuste os valores para a sua realidade."
        />
        <div className="reveal mt-14 grid gap-8 rounded-[2rem] border border-white/10 bg-surface-2/60 p-6 shadow-elevated md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-center gap-10">
            <RangeField
              label="Sessões por mês"
              value={sessions}
              min={1}
              max={12}
              onChange={setSessions}
              format={(v) => `${v} ${v === 1 ? "sessão" : "sessões"}`}
            />
            <RangeField
              label="Valor de cada sessão"
              value={price}
              min={50}
              max={250}
              step={10}
              onChange={setPrice}
              format={formatBRL}
            />
            <p className="text-sm text-ink-muted/80">
              Valores de referência. O preço de uma sessão varia de cidade para cidade.
            </p>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.12_0.012_255)] p-6 md:p-8">
            <div
              aria-hidden
              className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-pink/20 blur-3xl"
            />
            <div className="relative">
              <div className="text-[15px] text-ink-muted">
                Em 1 ano de sessões avulsas, você gastaria
              </div>
              <div className="mt-2 font-display text-5xl font-extrabold tracking-tight tabular-nums text-gradient-hot md:text-6xl">
                {formatBRL(animated)}
              </div>
              <div className="mt-7 space-y-4">
                <CompareBar
                  label="Sessões em clínica (12 meses)"
                  value={yearly}
                  max={max}
                  tone="hot"
                />
                <CompareBar
                  label="Terapimax (pagamento único)"
                  value={product}
                  max={max}
                  tone="brand"
                />
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
                O Terapimax se paga <strong className="text-ink">{payback}</strong>. Depois disso,
                cada sessão sai de graça, para você e para quem mora com você.
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                No Pix, dá cerca de{" "}
                <strong className="text-brand">R$ {formatCents(product / 365)}</strong> por dia no
                primeiro ano.
              </p>
              <PrimaryCta onClick={onCta} className="mt-7 w-full">
                Quero economizar na Black Friday
              </PrimaryCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompareBar({
  label,
  value,
  max,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  tone: "hot" | "brand";
}) {
  const pct = Math.max(4, (value / max) * 100);
  return (
    <div>
      <div className="flex justify-between gap-3 text-sm">
        <span className="text-ink-muted">{label}</span>
        <span className="shrink-0 whitespace-nowrap font-bold tabular-nums">
          {formatBRL(value)}
        </span>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-[width] duration-700 ease-out ${tone === "hot" ? "bg-hot-gradient" : "bg-brand-gradient"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium text-ink-muted">
          {label}
        </label>
        <span className="font-display text-2xl font-extrabold tabular-nums">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-4"
        style={{ "--fill": `${fill}%` } as CSSProperties}
      />
      <div className="mt-2 flex justify-between text-xs text-ink-muted/70">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function useAnimatedNumber(target: number) {
  const [v, setV] = useState(target);
  const raf = useRef<number | null>(null);
  useEffect(() => {
    const start = v;
    const delta = target - start;
    const t0 = performance.now();
    const dur = 600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(start + delta * eased));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return v;
}

/* ================================================================
 * Ofertas de Black Friday
 * ================================================================ */
function Offers() {
  return (
    <section
      id="ofertas"
      className="relative overflow-hidden border-t border-white/5 py-20 md:py-28"
    >
      <div
        aria-hidden
        className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-brand-pink/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute -right-40 bottom-20 h-[480px] w-[480px] rounded-full bg-brand/12 blur-[130px]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-hot-gradient px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white shadow-glow-hot">
            <Flame className="h-3.5 w-3.5" /> Ofertas de Black Friday
          </span>
          <h2 className="mt-5 text-balance font-display text-[2rem] font-extrabold leading-tight md:text-5xl">
            Escolha o seu alívio{" "}
            <span className="text-gradient-hot md:block">com preço de Black Friday</span>
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Duas opções, o mesmo cuidado. Você finaliza em poucos minutos com um atendente de
            verdade pelo WhatsApp.
          </p>
        </div>

        <div className="reveal mx-auto mt-10 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-6 text-center">
          <div className="text-xs font-bold uppercase tracking-[0.12em] text-[oklch(0.82_0.13_358)] sm:text-sm sm:tracking-[0.18em]">
            O preço de Black Friday acaba em
          </div>
          <div className="mt-4">
            <BigCountdown />
          </div>
          <div className="mt-4 text-sm text-ink-muted">
            Válido até {BLACK_FRIDAY_ENDS_LABEL} ou enquanto durar o estoque promocional.
          </div>
        </div>

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-2 lg:gap-7">
          {OFFER_LIST.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        <PurchaseSteps />
        <PaymentStrip />
      </div>
    </section>
  );
}

function BigCountdown() {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  if (t?.expired) {
    return (
      <p className="text-lg font-semibold">
        Condições especiais por tempo limitado. Fale com a gente!
      </p>
    );
  }
  const units = [
    { v: t?.days, l: "dias" },
    { v: t?.hours, l: "horas" },
    { v: t?.minutes, l: "min" },
    { v: t?.seconds, l: "seg" },
  ];
  return (
    <div className="flex items-start justify-center gap-1.5 sm:gap-3" role="timer" aria-live="off">
      {units.map((u, i) => (
        <div key={u.l} className="flex items-start gap-1.5 sm:gap-3">
          <div className="w-[68px] rounded-2xl border border-white/10 bg-black/40 py-3 text-center shadow-soft sm:w-[88px]">
            <div className="overflow-hidden font-display text-3xl font-extrabold leading-none tabular-nums sm:text-[2.6rem]">
              <span key={u.v ?? "x"} className="inline-block animate-tick text-gradient-hot">
                {u.v == null ? "--" : pad2(u.v)}
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-muted">
              {u.l}
            </div>
          </div>
          {i < units.length - 1 && (
            <span className="pt-2 text-2xl font-bold text-white/25 sm:pt-3">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

function OfferCard({
  offer,
  compact = false,
  onChoose,
}: {
  offer: Offer;
  compact?: boolean;
  onChoose?: () => void;
}) {
  const featured = !!offer.featured;
  const savings = pixSavings(offer);
  const pct = pixDiscountPercent(offer);
  // no modal, só os 2 argumentos principais — o botão de compra precisa caber na primeira tela do celular
  const features = compact ? offer.features.slice(0, 2) : offer.features;

  return (
    <article
      className={`relative flex h-full flex-col rounded-[1.75rem] ${compact ? "p-4 sm:p-5" : "p-6 md:p-8"} ${
        featured
          ? "border-spin bg-surface-2 shadow-glow-hot"
          : "border border-white/10 bg-surface-2/70 shadow-soft"
      }`}
    >
      <span
        className={`absolute -top-3.5 left-6 z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] ${
          featured ? "bg-hot-gradient text-white shadow-glow-hot" : `bg-white ${DARK_TEXT}`
        }`}
      >
        {featured ? (
          <Star className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Flame className="h-3.5 w-3.5" />
        )}
        {offer.badge}
      </span>

      <div
        className={`relative grid place-items-center overflow-hidden rounded-2xl bg-stage ${compact ? "mt-2 aspect-[5/2] sm:aspect-[16/9]" : "mt-3 aspect-[16/10]"}`}
      >
        <img
          src={offer.image}
          alt={offer.imageAlt}
          loading="lazy"
          className="h-[86%] w-auto max-w-[92%] object-contain drop-shadow-premium transition duration-500 hover:scale-[1.04]"
        />
        {offer.imageBadge ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[oklch(0.7_0.18_50)] px-2.5 py-1 text-xs font-extrabold text-white shadow-[0_8px_24px_-8px_oklch(0.7_0.18_50/0.7)]">
            <Flame className="h-3.5 w-3.5" /> {offer.imageBadge}
          </span>
        ) : (
          pct >= 10 && (
            <span className="absolute right-3 top-3 rounded-full bg-hot-gradient px-2.5 py-1 text-xs font-extrabold text-white shadow-glow-hot">
              -{pct}% no Pix
            </span>
          )
        )}
      </div>

      <h3
        className={`font-display font-extrabold ${compact ? "mt-3 text-xl" : "mt-6 text-2xl md:text-[1.75rem]"}`}
      >
        {offer.title}
      </h3>
      {!compact && <p className="mt-1.5 text-[15px] text-ink-muted">{offer.tagline}</p>}

      <ul className={compact ? "mt-3 space-y-1.5" : "mt-5 space-y-2.5"}>
        {features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 ${compact ? "text-sm" : "text-[15px]"}`}>
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {offer.note && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border border-heat/30 bg-heat/10 px-4 py-2.5 text-sm font-semibold text-[oklch(0.88_0.1_60)] ${compact ? "mt-3" : "mt-5"}`}
        >
          <Gift className="h-4 w-4 shrink-0" /> {offer.note}
        </div>
      )}

      <div className={`mt-auto ${compact ? "pt-4" : "pt-6"}`}>
        <div
          className={`rounded-2xl border border-white/10 bg-black/30 ${compact ? "px-4 py-3.5" : "p-5"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Preço de Black Friday
            </span>
            {savings > 0 && (
              <span className="rounded-full bg-brand-pink/15 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[oklch(0.84_0.12_358)]">
                Economize {formatBRL(savings)} no Pix
              </span>
            )}
          </div>
          <div className={`flex items-baseline gap-2 ${compact ? "mt-2" : "mt-3"}`}>
            <span className="text-lg font-semibold text-ink-muted">{offer.installments}x de</span>
            <span
              className={`font-display font-extrabold leading-none ${compact ? "text-4xl" : "text-5xl"}`}
            >
              {formatBRL(offer.installmentValue)}
            </span>
          </div>
          <div className="mt-1.5 text-sm text-ink-muted">sem juros no cartão</div>
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 text-[15px] ${compact ? "mt-3 pt-3" : "mt-4 pt-4"}`}
          >
            <QrCode className="h-4 w-4 text-brand" />
            <span className="text-ink-muted">ou</span>
            <strong className="font-display text-2xl font-extrabold text-brand">
              {formatBRL(offer.pix)}
            </strong>
            <span className="text-ink-muted">à vista no Pix</span>
            <span className="text-xs text-ink-muted">+ frete</span>
          </div>
        </div>

        <a
          href={orderWhatsappUrl(offer)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackWhatsAppClick(offer.name, offer.pix);
            onChoose?.();
          }}
          className={`btn-shine flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp-gradient px-6 text-[17px] font-extrabold text-white shadow-glow-whatsapp transition duration-200 hover:-translate-y-0.5 hover:brightness-110 ${compact ? "mt-4 py-3.5" : "mt-5 py-4"}`}
        >
          <WhatsAppIcon className="h-6 w-6" /> Garantir pelo WhatsApp
        </a>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-ink-muted">
          <Lock className="h-3.5 w-3.5 shrink-0" /> Mensagem pronta: você só confirma com o
          atendente.
        </p>
      </div>
    </article>
  );
}

function PurchaseSteps() {
  const steps: { icon: IconType; t: string; d: string }[] = [
    { icon: Gift, t: "Escolha a sua oferta", d: "Massageador de Pés ou Kit Alívio Completo." },
    {
      icon: WhatsAppIcon,
      t: "Toque em “Garantir pelo WhatsApp”",
      d: "A mensagem já vai pronta, com o produto e o preço.",
    },
    {
      icon: Headset,
      t: "Confirme com o atendente",
      d: "Ele informa o frete para o seu CEP e a forma de pagamento.",
    },
    {
      icon: Truck,
      t: "Receba em casa",
      d: "Enviamos para todo o Brasil, com 12 meses de garantia.",
    },
  ];
  return (
    <div className="reveal mt-20">
      <h3 className="text-center font-display text-2xl font-extrabold md:text-3xl">
        Como funciona a compra
      </h3>
      <p className="mt-2 text-center text-ink-muted">
        Simples, seguro e com gente de verdade do outro lado.
      </p>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, t, d }, i) => (
          <li key={t} className="card-dark relative rounded-2xl p-5">
            <span className="absolute right-4 top-4 font-display text-4xl font-extrabold text-white/[0.06]">
              {i + 1}
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
              <Icon className="h-5 w-5" />
            </span>
            <div className="mt-4 font-semibold">{t}</div>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PaymentStrip() {
  const items: { icon: IconType; label: string }[] = [
    { icon: QrCode, label: "Pix com desconto" },
    { icon: CreditCard, label: "Cartão em até 10x sem juros" },
    { icon: Barcode, label: "Boleto bancário" },
    { icon: ShieldCheck, label: "Garantia de 12 meses" },
  ];
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-[15px] text-ink-muted">
      {items.map(({ icon: Icon, label }) => (
        <span key={label} className="inline-flex items-center gap-2">
          <Icon className="h-4 w-4 text-brand" /> {label}
        </span>
      ))}
    </div>
  );
}

/* ================================================================
 * Compra segura
 * ================================================================ */
function Guarantee() {
  const items: { icon: IconType; t: string; d: string }[] = [
    {
      icon: ShieldCheck,
      t: "12 meses de garantia",
      d: "Cobertura contra defeitos de fabricação e suporte direto com a nossa equipe.",
    },
    {
      icon: BadgeCheck,
      t: "7 dias para desistir",
      d: "Direito de arrependimento garantido pelo Código de Defesa do Consumidor.",
    },
    {
      icon: Headset,
      t: "Atendimento humano",
      d: "Você fala com uma pessoa de verdade pelo WhatsApp, antes e depois da compra.",
    },
    {
      icon: Truck,
      t: "Envio para todo o Brasil",
      d: "O atendente informa o frete e o prazo de entrega para o seu CEP.",
    },
  ];

  return (
    <section className="border-t border-white/5 bg-surface py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="reveal flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="relative grid h-36 w-36 place-items-center">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full bg-brand/25 blur-2xl animate-glow"
            />
            <div className="relative grid h-32 w-32 place-items-center rounded-full border-2 border-brand/50 bg-surface-2 shadow-glow">
              <div className="text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-brand" />
                <div className="mt-1 font-display text-3xl font-extrabold leading-none">12</div>
                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                  meses de garantia
                </div>
              </div>
            </div>
          </div>
          <h2 className="mt-6 text-balance font-display text-3xl font-extrabold md:text-4xl">
            Compra segura do começo ao fim
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-muted">
            Atendimento humano, garantia de fábrica e todos os seus direitos de consumidor
            respeitados.
          </p>
        </div>
        <div className="reveal grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="card-dark rounded-2xl p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * FAQ
 * ================================================================ */
const FAQ_ITEMS = [
  {
    q: "Ele ajuda com fibromialgia, fascite plantar ou nervo ciático?",
    a: "O Terapimax não é um tratamento médico e não cura doenças. Muitas pessoas com essas condições usam a massagem e o calor para aliviar o desconforto e relaxar no dia a dia. Se você faz algum tratamento, converse com seu médico ou fisioterapeuta antes de usar.",
  },
  {
    q: "Massageia também as panturrilhas?",
    a: "Sim. Deitado na cama ou no chão, apoie as pernas no aparelho para massagear as panturrilhas. Nos pés, a massagem envolve a planta do pé por completo.",
  },
  {
    q: "É fácil de usar? Serve para pessoas mais velhas?",
    a: "Muito fácil: ligue na tomada, encaixe os pés e escolha o modo no painel touch ou no controle remoto. Não precisa de instalação nem de nenhum conhecimento técnico.",
  },
  {
    q: "Quanto tempo dura cada sessão?",
    a: "As sessões costumam durar de 10 a 20 minutos. Você pode usar todos os dias, no momento que preferir: depois do trabalho, assistindo TV ou antes de dormir.",
  },
  { q: "É bivolt?", a: "Sim, funciona em 110V e 220V. É só ligar na tomada." },
  {
    q: "A almofada esquenta mesmo?",
    a: "Sim. A Almofada Massageadora fica bem quentinha e tem luz infravermelha, que ajuda a ativar a circulação e a relaxar a lombar, a coluna e a cervical.",
  },
  {
    q: "Como faço para comprar?",
    a: "Toque em qualquer botão de compra, escolha a sua oferta e você vai para o WhatsApp com a mensagem pronta. Um atendente confirma o frete para o seu CEP e finaliza com você: Pix com desconto, cartão em até 10x sem juros ou boleto.",
  },
  {
    q: "Tem garantia?",
    a: "Sim: 12 meses de garantia contra defeitos de fabricação, com suporte direto da nossa equipe. E, como em toda compra a distância, você tem 7 dias para desistir, conforme o Código de Defesa do Consumidor.",
  },
  {
    q: "Quem não deve usar?",
    a: "Gestantes e pessoas com trombose, marca-passo, feridas ou lesões nos pés e nas pernas, ou qualquer condição de saúde específica, devem consultar um médico antes de usar. Se sentir dor durante o uso, interrompa a sessão.",
  },
  {
    q: "Até quando vale a promoção?",
    a: `As condições de Black Friday valem até ${BLACK_FRIDAY_ENDS_LABEL} ou enquanto durar o estoque promocional. Depois disso, os preços podem mudar.`,
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHead eyebrow="Dúvidas frequentes" title="Tudo o que você precisa saber" />
        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={it.q}
                className={`overflow-hidden rounded-2xl border transition ${isOpen ? "border-brand/40 bg-surface-2" : "border-white/10 bg-surface-2/50"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                >
                  <span className="text-[17px] font-semibold">{it.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${
                      isOpen ? `rotate-180 bg-brand ${DARK_TEXT}` : "bg-white/5 text-ink-muted"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-[16px] leading-relaxed text-ink-muted md:px-6">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <p className="text-ink-muted">Ainda ficou alguma dúvida?</p>
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Dúvida — FAQ")}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-whatsapp/50 bg-whatsapp/10 px-5 py-3 font-semibold text-[oklch(0.86_0.12_150)] transition hover:bg-whatsapp/20"
          >
            <WhatsAppIcon className="h-5 w-5" /> Falar com um atendente
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * CTA final
 * ================================================================ */
function FinalCTA({ onCta }: { onCta: () => void }) {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  const lastHours = t && !t.expired && t.days === 0;

  return (
    <section className="border-t border-white/5 bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[oklch(0.11_0.012_255)] px-6 py-12 text-center shadow-elevated md:p-16">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-pink/30 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em]">
              <Clock className="h-3.5 w-3.5 text-brand-pink" />
              {lastHours ? "Últimas horas de Black Friday" : "Últimos dias de Black Friday"}
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-balance font-display text-[2rem] font-extrabold leading-tight md:text-5xl">
              A Black Friday está acabando.{" "}
              <span className="text-gradient-hot md:block">
                O&nbsp;seu alívio não precisa esperar.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
              Comece hoje a terminar os dias com pés leves, pernas descansadas e a mente tranquila.
              Preço de Black Friday, 10x sem juros e desconto no Pix.
            </p>
            <div className="mt-8">
              <BigCountdown />
            </div>
            <PrimaryCta onClick={onCta} size="xl" className="mt-9 w-full sm:w-auto">
              Quero aproveitar a Black Friday
            </PrimaryCta>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand" /> Garantia de 12 meses
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-brand" /> Envio para todo o Brasil
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-brand" /> 10x sem juros
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headset className="h-4 w-4 text-brand" /> Atendimento humano
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * Rodapé
 * ================================================================ */
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[oklch(0.115_0.012_255)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <img
            src={logoDarkImg}
            alt="Terapimax"
            width={720}
            height={160}
            loading="lazy"
            className="h-12 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Bem-estar e alívio para o seu dia a dia, no conforto da sua casa.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold">Garantia & envio</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>12 meses de garantia</li>
            <li>7 dias para desistir (CDC)</li>
            <li>Envio para todo o Brasil</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Pagamento</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>Cartão em até 10x sem juros</li>
            <li>Pix com desconto</li>
            <li>Boleto bancário</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Contato</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 font-medium transition hover:text-brand"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("Rodapé")}
                className="inline-flex items-center gap-2 font-medium transition hover:text-brand"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href="https://instagram.com/terapimax_"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-muted transition hover:border-brand hover:text-brand"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://facebook.com/terapimax"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ink-muted transition hover:border-brand hover:text-brand"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-ink-muted/80">
          <p>
            <strong className="text-ink-muted">Aviso importante:</strong> os produtos Terapimax são
            aparelhos de massagem para bem-estar e relaxamento. Não são tratamento médico, não
            substituem a orientação de profissionais de saúde e não curam doenças. Gestantes e
            pessoas com trombose, marca-passo, feridas nos pés ou outras condições de saúde devem
            consultar um médico antes de usar. Ofertas válidas até {BLACK_FRIDAY_ENDS_LABEL} ou
            enquanto durar o estoque promocional.
          </p>
          <p className="mt-3 text-center">
            © {new Date().getFullYear()} Terapimax. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ================================================================
 * Elementos flutuantes
 * ================================================================ */
function StickyMobileCTA({ onCta }: { onCta: () => void }) {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[oklch(0.13_0.012_255/0.92)] px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg md:hidden">
      <div className="flex items-center gap-3">
        <div className="shrink-0 leading-tight">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[oklch(0.82_0.13_358)]">
            Black Friday
          </div>
          {t?.expired ? (
            <div className="text-xs text-ink-muted">tempo limitado</div>
          ) : (
            <div className="text-xs text-ink-muted">
              termina em <InlineCountdown t={t} className="text-ink" />
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onCta}
          className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-full bg-hot-gradient py-3.5 text-[15px] font-extrabold text-white shadow-glow-hot"
        >
          <Gift className="h-4 w-4" /> Aproveitar a oferta
        </button>
      </div>
    </div>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={GENERAL_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Terapimax pelo WhatsApp"
      onClick={() => trackWhatsAppClick("Botão flutuante")}
      className="group fixed bottom-24 right-4 z-40 md:bottom-6 md:right-6"
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-whatsapp animate-wa-ring" />
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp-gradient text-white shadow-glow-whatsapp transition group-hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      <span
        className={`pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-sm font-semibold opacity-0 shadow-elevated transition group-hover:opacity-100 md:block ${DARK_TEXT}`}
      >
        Dúvidas? Fale com a gente
      </span>
    </a>
  );
}

/* ================================================================
 * Modal de escolha da oferta
 * ================================================================ */
function SelectionModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const t = useCountdown(BLACK_FRIDAY_ENDS_AT);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 max-h-[92dvh] w-full max-w-4xl animate-rise overflow-y-auto rounded-t-[1.75rem] border border-white/10 bg-surface px-4 pb-6 pt-7 shadow-elevated sm:rounded-[1.75rem] sm:p-8">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-3 top-3 z-20 rounded-full p-2 text-ink-muted transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="mx-auto max-w-2xl px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-hot-gradient px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
            <Clock className="h-3.5 w-3.5" />
            {t?.expired ? (
              "Condições especiais"
            ) : (
              <>
                Termina em <InlineCountdown t={t} />
              </>
            )}
          </span>
          <h2
            id="offer-modal-title"
            className="mt-3 font-display text-[1.4rem] font-extrabold leading-tight sm:mt-4 md:text-3xl"
          >
            Escolha a sua oferta de Black Friday
          </h2>
          <p className="mt-2 hidden text-[15px] text-ink-muted sm:block">
            Toque em <strong className="text-ink">Garantir pelo WhatsApp</strong>: a mensagem já vai
            pronta e um atendente finaliza com você.
          </p>
        </div>

        <div className="mt-7 grid gap-7 md:mt-9 md:grid-cols-2 md:gap-5">
          {OFFER_LIST.map((offer) => (
            <OfferCard key={offer.id} offer={offer} compact onChoose={onClose} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <QrCode className="h-4 w-4 text-brand" /> Pix com desconto
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CreditCard className="h-4 w-4 text-brand" /> 10x sem juros
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-brand" /> Garantia de 12 meses
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-4 w-4 text-brand" /> Envio para todo o Brasil
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
 * Componentes utilitários
 * ================================================================ */
function SectionHead({
  eyebrow,
  title,
  sub,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`reveal mx-auto max-w-3xl text-center ${className}`}>
      <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand">{eyebrow}</div>
      <h2 className="mt-3 text-balance font-display text-3xl font-extrabold leading-tight md:text-[2.75rem]">
        {title}
      </h2>
      {sub && (
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">{sub}</p>
      )}
    </div>
  );
}

function PrimaryCta({
  onClick,
  children,
  size = "lg",
  className = "",
}: {
  onClick: () => void;
  children: ReactNode;
  size?: "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-7 py-4 text-base",
    xl: "px-9 py-5 text-lg",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-shine group inline-flex items-center justify-center gap-2 rounded-full bg-hot-gradient font-extrabold text-white shadow-glow-hot transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 ${sizes[size]} ${className}`}
    >
      {children}
      <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" />
    </button>
  );
}

function InlineCountdown({ t, className = "" }: { t: Countdown | null; className?: string }) {
  const label = !t
    ? "--:--:--"
    : `${t.days > 0 ? `${t.days}d ` : ""}${pad2(t.hours)}:${pad2(t.minutes)}:${pad2(t.seconds)}`;
  return <span className={`font-extrabold tabular-nums ${className}`}>{label}</span>;
}

function Stars() {
  return (
    <div className="flex text-[oklch(0.86_0.15_85)]" aria-label="5 estrelas">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
