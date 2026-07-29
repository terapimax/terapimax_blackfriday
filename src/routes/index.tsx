import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Sparkles, TrendingUp, Heart, Users, Repeat, Award,
  Check, X, ChevronDown, Star, Play, ArrowRight, Phone,
  MessageCircle, ShieldCheck, CreditCard, Truck, Instagram, Facebook,
  Clock, Zap, Smile, HeartHandshake,
} from "lucide-react";
import heroImg from "@/assets/hero-massager.png";
import cushionImg from "@/assets/upsell-cushion.png";
import logoImg from "@/assets/logo-terapimax.png";
import reflexologyMapImg from "@/assets/reflexology-map.png";
import detailBackImg from "@/assets/detail-back.jpg";
import detailAngleTopImg from "@/assets/detail-angle-top.jpg";
import detailSofaImg from "@/assets/detail-sofa.jpg";
import detailAngleLowImg from "@/assets/detail-angle-low.jpg";
import detailCalfImg from "@/assets/detail-calf.png";
import colorsImg from "@/assets/available-colors.png";
import pretoAbsolutoImg from "@/assets/preto-absoluto.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const CTA_HREF = "#comprar";

function Index() {
  const [isSelectionModalOpen, setIsSelectionModalOpen] = useState(false);
  const openModal = () => setIsSelectionModalOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero onCtaClick={openModal} />
        <Benefits />
        <ProductGallery />
        <ThreeOptions onCtaClick={openModal} />
        <Timeline />
        <Reflexology />
        <Simulator />
        <Videos />
        <Testimonials />
        <BeforeAfter />
        <Upsell />
        <FAQ />
        <FinalCTA onCtaClick={openModal} />
      </main>
      <Footer />
      <StickyMobileCTA onCtaClick={openModal} />
      <WhatsAppButton />
      <SelectionModal 
        isOpen={isSelectionModalOpen} 
        onClose={() => setIsSelectionModalOpen(false)} 
      />
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-auto max-w-6xl px-4 transition-all ${scrolled ? "" : ""}`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${scrolled ? "glass shadow-soft" : ""}`}>
          <a href="#" className="flex items-center gap-2">
            <img src={logoImg} alt="Terapimax" className="h-10 w-auto object-contain" />
          </a>
          <nav className="hidden items-center gap-8 text-sm text-ink-muted md:flex">
            <a href="#beneficios" className="hover:text-foreground">Benefícios</a>
            <a href="#galeria" className="hover:text-foreground">Detalhes</a>
            <a href="#como" className="hover:text-foreground">Como usar</a>
            <a href="#simulador" className="hover:text-foreground">Retorno</a>
            <a href="#depoimentos" className="hover:text-foreground">Depoimentos</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
          <a
            href={CTA_HREF}
            className="hidden rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-95 md:inline-flex"
          >
            Quero começar
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero({ onCtaClick }: { onCtaClick: () => void }) {
  const seals = ["Atendimento Premium", "Mais Conforto", "Mais Indicações", "Ticket Médio Maior"];
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24 bg-hero">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 px-3 py-1 text-xs font-medium text-ink-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Novo padrão de atendimento premium
          </span>
          <h1 className="mt-5 text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Transforme um atendimento comum em uma experiência que suas clientes{" "}
            <span className="bg-gradient-to-r from-[oklch(0.6_0.1_190)] to-[oklch(0.68_0.19_355)] bg-clip-text text-transparent">nunca esquecem.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted">
            Profissionais de beleza, podologia e estética estão aumentando o valor percebido dos seus atendimentos usando a Reflexologia Podal como diferencial.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a 
              href={CTA_HREF} 
              onClick={(e) => { e.preventDefault(); onCtaClick(); }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:translate-y-[-1px]"
            >
              Quero Experiência Premium <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a href="#videos" className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground shadow-soft transition hover:bg-surface">
              <Play className="h-4 w-4" /> Demonstração
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
            {seals.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-brand" /> {s}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex text-brand">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-sm text-ink-muted">Centenas de profissionais satisfeitas</span>
          </div>
        </div>
        <div className="relative animate-rise [animation-delay:120ms] flex items-center justify-center min-h-[380px] md:min-h-[460px] py-4">
          <div className="absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-35 blur-3xl scale-110" />
          <div className="relative w-full flex justify-center">
            <img src={heroImg} alt="Massageador profissional Terapimax" className="animate-float h-auto w-full max-w-[110%] sm:max-w-[100%] md:max-w-[115%] lg:max-w-[130%] object-contain drop-shadow-premium" />
          </div>
          <div className="glass absolute -bottom-6 -left-6 hidden rounded-2xl p-4 shadow-soft sm:block z-10">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-primary-foreground">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-ink-muted">Ticket médio</div>
                <div className="text-sm font-bold">+R$ 40 por cliente</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */
function Benefits() {
  const items = [
    { icon: Heart, title: "Encante suas clientes", text: "Um momento de cuidado que gera memória afetiva com sua marca." },
    { icon: TrendingUp, title: "Aumente o valor percebido", text: "Deixe de competir por preço — agora você vende experiência." },
    { icon: CreditCard, title: "Cobrança adicional por protocolo", text: "Um novo item de receita dentro do seu atendimento atual." },
    { icon: Users, title: "Mais indicações", text: "Clientes encantadas gravam stories e trazem novas clientes." },
    { icon: Repeat, title: "Fidelização", text: "Recorrência maior porque nenhuma concorrente oferece isso." },
    { icon: Award, title: "Diferencial competitivo", text: "Posicione seu espaço como referência premium na sua região." },
  ];
  return (
    <section id="beneficios" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Por que agora"
          title="Por que as melhores profissionais estão fazendo isso?"
          sub="Não é sobre um massageador. É sobre elevar cada atendimento a outro patamar."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group relative rounded-3xl border border-border bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-brand transition group-hover:bg-brand-gradient group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Product Gallery ---------- */
function ProductGallery() {
  const images = [
    {
      src: detailAngleTopImg,
      title: "Painel Digital Touch",
      desc: "Interface intuitiva para selecionar os 3 modos de massagem, intensidade e o aquecimento relaxante.",
    },
    {
      src: detailCalfImg,
      title: "Massagem de Panturrilha",
      desc: "Desenho inteligente que também massageia panturrilhas e pernas, bastando deitar ou inclinar o aparelho.",
    },
    {
      src: detailSofaImg,
      title: "Prático e Elegante",
      desc: "Desenvolvido com perfil ideal para usar sob a poltrona do estúdio, sofá de casa ou recepção.",
    },
    {
      src: detailAngleLowImg,
      title: "Ergonomia Envolvente",
      desc: "Cavidade interna anatômica que envolve o pé por completo, simulando a massagem reflexa manual.",
    },
    {
      src: detailBackImg,
      title: "Design Minimalista",
      desc: "Parte traseira lisa na cor branca premium que combina com qualquer ambiente profissional.",
    },
    {
      src: colorsImg,
      title: "Disponível em 2 Cores",
      desc: "Escolha entre as cores Branco Premium e Preto Absoluto para combinar com o estilo do seu espaço.",
      isTransparent: true,
    },
  ];

  return (
    <section id="galeria" className="py-20 md:py-28 bg-surface">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead 
          eyebrow="Mais Detalhes" 
          title="Galeria de Detalhes do Produto" 
          sub="Imagens reais que demonstram o design premium, ergonomia e a versatilidade de uso do Terapimax." 
        />
        
        <div className="mt-14 grid gap-6 grid-cols-12">
          {images.map((img) => (
            <div 
              key={img.title} 
              className="group overflow-hidden rounded-[2rem] border border-border bg-white p-4 shadow-soft transition hover:shadow-elevated hover:-translate-y-1 col-span-12 md:col-span-6 lg:col-span-4"
            >
              <div className="overflow-hidden rounded-2xl bg-surface relative aspect-[4/3] md:aspect-[16/10] flex items-center justify-center">
                <img 
                  src={img.src} 
                  alt={img.title} 
                  loading="lazy" 
                  className={`transition duration-500 group-hover:scale-105 ${img.isTransparent ? "h-auto w-auto max-h-[85%] max-w-[85%] object-contain drop-shadow-md animate-float" : "h-full w-full object-cover"}`} 
                />
              </div>
              <div className="px-3 pt-4 pb-2">
                <h3 className="text-lg font-bold text-ink">{img.title}</h3>
                <p className="mt-1 text-sm text-ink-muted leading-relaxed">{img.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Three Options ---------- */
function ThreeOptions({ onCtaClick }: { onCtaClick: () => void }) {
  const cols = [
    {
      tag: "❌ Atendimento comum",
      title: "O padrão do mercado",
      items: ["Cliente espera mexendo no celular", "Pouca experiência", "Pouca lembrança", "Preço vira o principal fator"],
      tone: "neutral",
    },
    {
      tag: "🟡 Atendimento com cortesia",
      title: "Um passo à frente",
      items: ["Cliente relaxa", "Surpresa positiva", "Maior satisfação", "Mais chances de retorno"],
      tone: "warm",
    },
    {
      tag: "🟢 Atendimento Premium",
      title: "O novo padrão que você vai criar",
      items: [
        "Cobre pela experiência",
        "Adicione valor ao protocolo",
        "Ticket médio maior",
        "Cliente sente atendimento exclusivo",
      ],
      tone: "premium",
    },
  ];
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Você tem 3 opções"
          title="Qual delas descreve o seu negócio hoje?"
          sub="A diferença entre disputar preço e vender experiência é escolher o próximo nível."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cols.map((c) => {
            const premium = c.tone === "premium";
            return (
              <div
                key={c.tag}
                className={`relative rounded-3xl border p-8 transition ${
                  premium
                    ? "border-transparent bg-ink text-white shadow-glow md:-translate-y-4 md:scale-[1.02]"
                    : "border-border bg-white text-foreground shadow-soft"
                }`}
              >
                {premium && (
                  <div className="absolute -top-3 left-6 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Recomendado
                  </div>
                )}
                <div className={`text-sm ${premium ? "text-white/70" : "text-ink-muted"}`}>{c.tag}</div>
                <h3 className="mt-2 text-xl font-bold">{c.title}</h3>
                <ul className="mt-6 space-y-3">
                  {c.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      {premium ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      ) : c.tone === "neutral" ? (
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/60" />
                      ) : (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                      )}
                      <span className={premium ? "text-white/90" : ""}>{i}</span>
                    </li>
                  ))}
                </ul>
                {premium && (
                  <a 
                    href={CTA_HREF} 
                    onClick={(e) => { e.preventDefault(); onCtaClick(); }}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft"
                  >
                    Quero Experiência Premium <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const steps = [
    { n: "01", emoji: "👋", t: "Cliente chega", d: "Sensação de spa e acolhimento desde o primeiro minuto." },
    { n: "02", emoji: "🦶", t: "Enquanto aguarda", d: "Usa o Terapimax na recepção — a espera vira prazer." },
    { n: "03", emoji: "✨", t: "Durante o procedimento", d: "Relaxamento contínuo enquanto você realiza o serviço." },
    { n: "04", emoji: "💆", t: "Pós atendimento", d: "Momento final de autocuidado antes de sair." },
    { n: "05", emoji: "📱", t: "Efeito Uau!", d: "Stories, indicações e retorno. Marketing orgânico real." },
  ];

  return (
    <section id="como" className="py-20 md:py-28 bg-surface relative overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[400px] w-[400px] rounded-full bg-brand-gradient opacity-[0.04] blur-[100px]" />
      <div className="mx-auto max-w-6xl px-4 relative z-10">
        <SectionHead
          eyebrow="Como utilizar"
          title="A jornada da sua cliente em 5 passos"
          sub="De uma espera comum a uma experiência inesquecível."
        />

        {/* Desktop & Tablet: Horizontal stepper / Grid */}
        <div className="mt-14 relative hidden md:block">
          {/* Connecting line */}
          <div className="absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid gap-6 md:grid-cols-5">
            {steps.map((s) => (
              <div key={s.n} className="group relative text-center">
                {/* Emoji circle */}
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-white text-2xl shadow-soft transition group-hover:shadow-elevated group-hover:-translate-y-0.5">
                  {s.emoji}
                  {/* Step badge */}
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient text-[10px] font-bold text-white shadow-sm">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile-only layout: Left-aligned rows with larger, highly readable fonts */}
        <div className="mt-12 space-y-4 md:hidden">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-4 items-start p-4 rounded-2xl bg-white border border-border/60 shadow-soft">
              {/* Left Column: Emoji Circle with Step number */}
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 text-2xl shadow-sm">
                {s.emoji}
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient text-[9px] font-bold text-white shadow-sm">
                  {s.n}
                </span>
              </div>
              
              {/* Right Column: Text content */}
              <div className="flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand">Passo {s.n}</span>
                <h3 className="text-base font-bold text-ink mt-0.5">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Reflexology ---------- */
function Reflexology() {
  const items = [
    { title: "Relaxamento Profundo", text: "Estímulo de zonas reflexas que acalma a mente e alivia tensões corporais." },
    { title: "Redução do Cansaço", text: "Alívio imediato da sensação de pernas pesadas e fadiga do dia a dia." },
    { title: "Sensação de Bem-estar", text: "Estimula o equilíbrio natural e a liberação de hormônios do bem-estar." },
    { title: "Maior Conforto", text: "Uma experiência acolhedora que torna os atendimentos mais agradáveis." },
    { title: "Experiência Diferenciada", text: "Destaque seu negócio do mercado com um spa terapêutico integrado." },
    { title: "Momento de Autocuidado", text: "Entrega de cuidado exclusivo que fideliza e encanta as clientes." },
  ];
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="Bem-estar" title="Benefícios da Reflexologia Podal" sub="Conforto e autocuidado para uma experiência memorável." />
        
        <div className="mt-14 grid gap-10 items-center lg:grid-cols-12">
          {/* Lado esquerdo: Mapa da Reflexologia */}
          <div className="lg:col-span-5 relative flex justify-center items-center py-4">
            {/* Brilho neon de fundo */}
            <div className="absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-20 blur-3xl scale-90" />
            {/* Imagem do mapa de reflexologia */}
            <img 
              src={reflexologyMapImg} 
              alt="Mapa de Reflexologia Podal" 
              className="animate-float h-auto w-full max-w-[280px] md:max-w-[310px] object-contain drop-shadow-[0_15px_30px_rgba(10,131,127,0.2)]" 
            />
          </div>

          {/* Lado direito: Grid de benefícios com maior detalhamento */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {items.map(({ title, text }) => (
              <div key={title} className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-5 shadow-soft hover:shadow-elevated transition-all">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[oklch(0.965_0.003_260)] text-brand">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h3 className="font-semibold text-base text-ink">{title}</h3>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Simulator ---------- */
function Simulator() {
  const [clientes, setClientes] = useState(10);
  const [preco, setPreco] = useState(20);
  const monthly = useMemo(() => clientes * preco * 22, [clientes, preco]);
  const display = useAnimatedNumber(monthly);
  return (
    <section id="simulador" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="Simule seu retorno" title="Calcule quanto você pode faturar por mês" sub="Números conservadores, considerando 22 dias úteis." />
        <div className="mt-14 grid gap-8 rounded-[2rem] border border-border bg-white p-8 shadow-elevated md:grid-cols-2 md:p-12">
          <div className="space-y-8">
            <RangeField label="Atendimentos por dia" value={clientes} min={1} max={40} onChange={setClientes} suffix=" clientes" />
            <RangeField label="Valor cobrado pela experiência" value={preco} min={5} max={100} step={5} onChange={setPreco} prefix="R$ " />
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-ink p-8 text-white">
            <div className="text-sm text-white/70">Receita mensal estimada</div>
            <div className="mt-2 font-display text-5xl font-extrabold tracking-tight md:text-6xl">
              R$ {display.toLocaleString("pt-BR")}
            </div>
            <div className="mt-4 text-sm text-white/70">
              Só com o adicional da experiência premium — sem contar novas indicações e recorrência.
            </div>
            <a 
              href={CTA_HREF} 
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft"
            >
              Quero começar hoje <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function RangeField({
  label, value, min, max, step = 1, onChange, prefix = "", suffix = "",
}: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; prefix?: string; suffix?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium text-ink-muted">{label}</label>
        <span className="font-display text-2xl font-bold">{prefix}{value}{suffix}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[oklch(0.55_0.09_190)]"
      />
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
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return v;
}

/* ---------- Videos ---------- */
function Videos() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const videoList = [
    {
      id: 1,
      src: "/videos/reflexologia_podal (1).mp4",
      poster: "/videos/thumbs/reflexologia_podal (1).jpg",
      title: "Encantamento no Atendimento",
      tag: "Reação #1",
    },
    {
      id: 2,
      src: "/videos/reflexologia_podal (2).mp4",
      poster: "/videos/thumbs/reflexologia_podal (2).jpg",
      title: "Reação Imediata da Cliente",
      tag: "Reação #2",
    },
    {
      id: 3,
      src: "/videos/reflexologia_podal (3).mp4",
      poster: "/videos/thumbs/reflexologia_podal (3).jpg",
      title: "Sessão Completa de Bem-estar",
      tag: "Reação #3",
    },
    {
      id: 4,
      src: "/videos/reflexologia_podal (4).mp4",
      poster: "/videos/thumbs/reflexologia_podal (4).jpg",
      title: "Elevação do Padrão do Espaço",
      tag: "Reação #4",
    },
    {
      id: 5,
      src: "/videos/reflexologia_podal (5).mp4",
      poster: "/videos/thumbs/reflexologia_podal (5).jpg",
      title: "Conforto no Atendimento",
      tag: "Reação #5",
    },
    {
      id: 6,
      src: "/videos/reflexologia_podal (6).mp4",
      poster: "/videos/thumbs/reflexologia_podal (6).jpg",
      title: "Protocolo de Reflexologia Podal",
      tag: "Reação #6",
    },
    {
      id: 7,
      src: "/videos/reflexologia_podal (7).mp4",
      poster: "/videos/thumbs/reflexologia_podal (7).jpg",
      title: "Fidelização e Experiência Uau",
      tag: "Reação #7",
    },
    {
      id: 8,
      src: "/videos/adriana_prova_social.mp4",
      poster: "/videos/thumbs/adriana_prova_social.jpg",
      title: "Depoimento Adriana",
      tag: "Reação #8",
    },
    {
      id: 9,
      src: "/videos/anderson.mp4",
      poster: "/videos/thumbs/anderson.jpg",
      title: "Depoimento Anderson",
      tag: "Reação #9",
    },
    {
      id: 10,
      src: "/videos/campanha_almofada.mp4",
      poster: "/videos/thumbs/campanha_almofada.jpg",
      title: "Campanha Almofada",
      tag: "Reação #10",
    },
    {
      id: 11,
      src: "/videos/whatsapp_2025_01_09.mp4",
      poster: "/videos/thumbs/whatsapp_2025_01_09.jpg",
      title: "Demonstração de Uso",
      tag: "Reação #11",
    },
    {
      id: 12,
      src: "/videos/whatsapp_2026_04_30.mp4",
      poster: "/videos/thumbs/whatsapp_2026_04_30.jpg",
      title: "Experiência no Atendimento",
      tag: "Reação #12",
    },
    {
      id: 13,
      src: "/videos/testemunho_marcos.mp4",
      poster: "/videos/thumbs/testemunho_marcos.jpg",
      title: "Testemunho Marcos",
      tag: "Reação #13",
    },
    {
      id: 14,
      src: "/videos/whatsapp_2025_01_05.mp4",
      poster: "/videos/thumbs/whatsapp_2025_01_05.jpg",
      title: "Resultado e Satisfação",
      tag: "Reação #14",
    },
  ];

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      checkScroll();
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", checkScroll);
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <section id="videos" className="bg-surface py-20 md:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Reações reais</div>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold leading-tight md:text-4xl">Veja a reação das clientes</h2>
            <p className="mt-4 text-ink-muted">Momentos capturados dentro de espaços que já elevaram o padrão e transformaram seus atendimentos.</p>
          </div>
          
          {/* Slide Navigation Buttons */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-ink transition-all ${
                canScrollLeft 
                  ? "hover:bg-surface-2 cursor-pointer shadow-soft opacity-100" 
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Anterior"
            >
              <ChevronDown className="h-5 w-5 rotate-90" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-ink transition-all ${
                canScrollRight 
                  ? "hover:bg-surface-2 cursor-pointer shadow-soft opacity-100" 
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Próximo"
            >
              <ChevronDown className="h-5 w-5 -rotate-90" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-6 px-1"
        >
          {videoList.map((v) => (
            <div 
              key={v.id} 
              onClick={() => setActiveVideo(v.src)}
              className="group relative aspect-[9/16] w-[260px] sm:w-[280px] shrink-0 overflow-hidden rounded-3xl border border-border bg-black shadow-soft cursor-pointer transition hover:shadow-elevated hover:-translate-y-1 snap-start"
            >
              {/* Poster Thumbnail de Alta Performance (Instantâneo sem tela preta) */}
              <img 
                src={v.poster} 
                alt={v.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 brightness-[0.85] transition duration-500 group-hover:scale-105 group-hover:brightness-[0.75]" 
              />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <button className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-ink shadow-glow transition group-hover:scale-110 group-hover:bg-white">
                  <Play className="h-5 w-5 translate-x-0.5 text-brand fill-brand" />
                </button>
              </div>
              
              {/* Text Content Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white z-15">
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand">{v.tag}</div>
                <div className="font-semibold text-sm mt-1 leading-snug">{v.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setActiveVideo(null)}
          />
          
          {/* Close Button */}
          <button 
            onClick={() => setActiveVideo(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors p-3 rounded-full bg-black/50 hover:bg-black/80 z-20"
            aria-label="Fechar vídeo"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Video Container */}
          <div className="relative w-full max-w-sm aspect-[9/16] rounded-2xl overflow-hidden shadow-elevated z-10 border border-white/10 animate-rise max-h-[85vh] flex items-center justify-center bg-black">
            <video 
              src={activeVideo} 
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

/* ---------- Testimonials marquee ---------- */
function Testimonials() {
  const items = [
    { 
      n: "Ana Beatriz", 
      c: "São Paulo, SP", 
      t: "Aumentei R$ 2.800 no faturamento em 30 dias. Minhas clientes amaram.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
    },
    { 
      n: "Camila Rocha", 
      c: "Curitiba, PR", 
      t: "Minha agenda ficou lotada. Virou o diferencial do meu estúdio.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200"
    },
    { 
      n: "Juliana Alves", 
      c: "Rio de Janeiro, RJ", 
      t: "As clientes filmam stories toda vez. Marketing orgânico total.",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200&h=200"
    },
    { 
      n: "Patrícia Lima", 
      c: "Belo Horizonte, MG", 
      t: "Comecei a cobrar +R$ 30 no protocolo e ninguém questiona.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200"
    },
    { 
      n: "Fernanda Souza", 
      c: "Porto Alegre, RS", 
      t: "O nível de indicação triplicou. Melhor investimento do ano.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200"
    },
    { 
      n: "Renata Duarte", 
      c: "Salvador, BA", 
      t: "Meu salão virou referência de atendimento premium na região.",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200&h=200"
    },
  ];
  const loop = [...items, ...items];
  return (
    <section id="depoimentos" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="Prova social" title="Profissionais que já vivem esse novo padrão" />
      </div>
      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-5 px-4">
          {loop.map((it, i) => (
            <div key={i} className="w-[320px] shrink-0 rounded-3xl border border-border bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                {it.avatar ? (
                  <img src={it.avatar} alt={it.n} className="h-11 w-11 rounded-full object-cover border border-border" />
                ) : (
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient font-semibold text-primary-foreground">
                    {it.n[0]}
                  </div>
                )}
                <div>
                  <div className="text-sm font-semibold">{it.n}</div>
                  <div className="text-xs text-ink-muted">{it.c}</div>
                </div>
              </div>
              <div className="mt-3 flex text-brand">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">"{it.t}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Before / After ---------- */
function BeforeAfter() {
  const before = ["Cliente aguardando", "Sem diferencial", "Disputa por preço", "Igual a concorrência"];
  const after = ["Cliente encantada", "Relaxando", "Gravando stories", "Indicando amigas", "Voltando sempre"];
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead eyebrow="Antes e depois" title="O que muda no seu espaço" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-8 shadow-soft">
            <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Antes</div>
            <h3 className="mt-2 text-2xl font-bold">Atendimento comum</h3>
            <ul className="mt-6 space-y-3">
              {before.map((b) => (
                <li key={b} className="flex items-center gap-3 text-ink-muted">
                  <X className="h-4 w-4" /> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl border border-transparent bg-ink p-8 text-white shadow-glow">
            <div className="text-xs font-semibold uppercase tracking-widest text-brand">Depois</div>
            <h3 className="mt-2 text-2xl font-bold">Experiência Terapimax</h3>
            <ul className="mt-6 space-y-3">
              {after.map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-brand" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Upsell ---------- */
function Upsell() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] border border-border bg-white p-8 shadow-elevated md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-brand">
              Complete a experiência premium
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold md:text-4xl">Almofada Massageadora Terapimax</h2>
            <p className="mt-4 text-ink-muted">
              Ofereça massagem também nas costas, lombar e pernas enquanto a cliente realiza os procedimentos. Uma camada extra de conforto que multiplica o valor percebido.
            </p>
            <a 
              href={CTA_HREF} 
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft"
            >
              Quero o Kit Completo <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-20 blur-3xl scale-95" />
            <img src={cushionImg} loading="lazy" alt="Kit Completo Terapimax" className="h-auto w-full max-w-[95%] object-contain drop-shadow-premium animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    { q: "Posso cobrar pela massagem?", a: "Sim. A maioria das profissionais adiciona a experiência como um upgrade do protocolo, cobrando um valor extra ou incluindo em pacotes premium." },
    { q: "É fácil de utilizar?", a: "Extremamente fácil. Basta ligar, escolher o modo e a cliente já começa a relaxar. Nenhum treinamento técnico necessário." },
    { q: "Possui garantia?", a: "Sim, 12 meses de garantia contra defeitos de fabricação e suporte direto com nossa equipe." },
    { q: "Quanto tempo dura cada sessão?", a: "As sessões podem variar de 10 a 20 minutos, encaixando perfeitamente na duração dos procedimentos." },
    { q: "É bivolt?", a: "Sim, funciona em 110V e 220V — plug and play." },
    { q: "Qual peso suporta?", a: "Suporta com folga o uso confortável de clientes adultos, com estrutura reforçada e acabamento premium." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHead eyebrow="Perguntas frequentes" title="Tudo o que você quer saber" />
        <div className="mt-14 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold">{it.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-ink-muted transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-all ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-ink-muted">{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <section id="comprar" className="py-20 md:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-10 text-center text-white shadow-glow md:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-brand-glow opacity-30 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium">
              <Clock className="h-3.5 w-3.5" /> Unidades limitadas este mês
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-tight md:text-5xl">
              Sua concorrência vende procedimentos. Você pode vender uma experiência{" "}
              <span className="bg-gradient-to-r from-[oklch(0.85_0.1_190)] to-[oklch(0.75_0.15_355)] bg-clip-text text-transparent">inesquecível.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Comece hoje. Aumente seu ticket médio, encante suas clientes e transforme cada atendimento em marketing orgânico.
            </p>
            <a 
              href={CTA_HREF} 
              onClick={(e) => { e.preventDefault(); onCtaClick(); }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-base font-bold shadow-glow transition hover:translate-y-[-1px]"
            >
              Quero Experiência Premium <ArrowRight className="h-5 w-5" />
            </a>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" /> Garantia 12 meses</span>
              <span className="inline-flex items-center gap-1.5"><Truck className="h-4 w-4" /> Envio para todo o Brasil</span>
              <span className="inline-flex items-center gap-1.5"><CreditCard className="h-4 w-4" /> Parcele em até 12x</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logoImg} alt="Terapimax" className="h-12 w-auto object-contain" />
          </div>
          <p className="mt-3 text-sm text-ink-muted">Experiências premium para profissionais que querem elevar o padrão do seu atendimento.</p>
        </div>
        <div>
          <div className="text-sm font-semibold">Garantia & Envio</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>12 meses de garantia</li>
            <li>Envio para todo o Brasil</li>
            <li>Suporte especializado</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Pagamento</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>Cartão em até 12x</li>
            <li>Pix com desconto</li>
            <li>Boleto bancário</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Contato</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" /> 
              <a href="tel:+551151945987" className="hover:text-brand font-medium transition-colors">(11) 5194-5987</a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4" /> 
              <a href="https://wa.me/5511916109651" target="_blank" rel="noreferrer" className="hover:text-brand font-medium transition-colors">(11) 91610-9651</a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="https://instagram.com/terapimax_" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink-muted transition hover:text-brand hover:border-brand"><Instagram className="h-4 w-4" /></a>
            <a href="https://facebook.com/terapimax" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink-muted transition hover:text-brand hover:border-brand"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Terapimax. Todos os direitos reservados.
      </div>
    </footer>
  );
}

/* ---------- Floating widgets ---------- */
function StickyMobileCTA({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/90 p-3 backdrop-blur md:hidden">
      <a 
        href={CTA_HREF} 
        onClick={(e) => { e.preventDefault(); onCtaClick(); }}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient py-3.5 text-sm font-semibold text-primary-foreground shadow-soft"
      >
        <Zap className="h-4 w-4" /> Quero Experiência Premium
      </a>
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511916109651"
      target="_blank" rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-20 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.75_0.18_150)] text-white shadow-glow transition hover:scale-105 md:bottom-6"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

/* ---------- Utility ---------- */
function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</div>
      <h2 className="mt-3 text-balance font-display text-3xl font-extrabold leading-tight md:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-ink-muted">{sub}</p>}
    </div>
  );
}

/* ---------- Selection Modal ---------- */
interface SelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function SelectionModal({ isOpen, onClose }: SelectionModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProductSelection = (productName: string, priceText: string) => {
    const baseMessage = `Olá! Vi o site da Terapimax e quero garantir a minha Experiência Premium. Escolhi o ${productName} no valor promocional (${priceText}). Como faço para finalizar o pedido?`;
    const encodedText = encodeURIComponent(baseMessage);
    const whatsappUrl = `https://wa.me/5511916109651?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  const products = [
    {
      id: "branco",
      name: "Massageador Terapimax - Branco Premium",
      image: heroImg,
      badge: "Clássico",
      pricePix: "R$ 1.180 + frete",
      priceInstallments: "10x de R$ 137 sem juros",
      description: "O design elegante que combina perfeitamente com qualquer ambiente profissional ou residencial.",
    },
    {
      id: "preto",
      name: "Massageador Terapimax - Preto Absoluto",
      image: pretoAbsolutoImg,
      badge: "Exclusivo",
      pricePix: "R$ 1.180 + frete",
      priceInstallments: "10x de R$ 137 sem juros",
      description: "Sofisticação e discrição em uma cor premium marcante para o seu estúdio.",
    },
    {
      id: "kit",
      name: "Kit Experiência do Cliente",
      image: cushionImg,
      badge: "Melhor Escolha",
      isPremium: true,
      pricePix: "R$ 1.560 + frete",
      priceInstallments: "10x de R$ 165 sem juros",
      description: "Massageador de Pés + Almofada Massageadora Terapimax. A experiência de spa completa para o corpo todo.",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl rounded-3xl bg-white p-6 md:p-8 shadow-elevated z-10 animate-rise max-h-[90vh] overflow-y-auto border border-border">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-ink-muted hover:text-ink transition-colors p-2 rounded-full hover:bg-surface-2"
          aria-label="Fechar"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Garante seu Desconto</span>
          <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-ink leading-tight">Escolha sua Experiência Premium</h2>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
            Selecione o modelo desejado abaixo para garantir as condições especiais e finalizar o pedido no WhatsApp com um atendente.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <div 
              key={p.id}
              className={`relative flex flex-col rounded-2xl border bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 ${
                p.isPremium 
                  ? "border-[oklch(0.68_0.19_355)] ring-2 ring-[oklch(0.68_0.19_355)/0.2]" 
                  : "border-border"
              }`}
            >
              {/* Badge */}
              <span className={`absolute -top-3 left-4 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase ${
                p.isPremium 
                  ? "bg-brand-pink text-white shadow-soft" 
                  : "bg-surface-2 text-ink-muted border border-border"
              }`}>
                {p.badge}
              </span>

              {/* Image Container */}
              <div className="mt-2 aspect-[4/3] rounded-xl bg-surface flex items-center justify-center p-3 overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="h-full w-full object-contain transition duration-500 hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="mt-4 flex-1 flex flex-col">
                <h3 className="font-bold text-base text-ink leading-snug">{p.name}</h3>
                <p className="mt-1 text-xs text-ink-muted leading-relaxed min-h-[3rem]">{p.description}</p>
                
                {/* Pricing Box */}
                <div className="mt-4 py-3 px-4 rounded-xl bg-surface border border-border/60">
                  <div className="text-[10px] text-ink-muted uppercase font-semibold">Valor Especial</div>
                  <div className="text-xl font-extrabold text-brand mt-0.5">{p.priceInstallments}</div>
                  <div className="text-xs text-ink-muted mt-1">
                    ou <span className="font-semibold text-ink">{p.pricePix}</span> à vista
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleProductSelection(p.name, p.priceInstallments)}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:opacity-95 ${
                  p.isPremium 
                    ? "bg-brand-pink shadow-[0_4px_12px_rgba(230,81,133,0.3)] hover:shadow-[0_6px_16px_rgba(230,81,133,0.4)]" 
                    : "bg-brand-gradient shadow-[0_4px_12px_rgba(10,131,127,0.2)] hover:shadow-[0_6px_16px_rgba(10,131,127,0.3)]"
                }`}
              >
                <MessageCircle className="h-4.5 w-4.5 animate-pulse" /> Garantir no WhatsApp
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
