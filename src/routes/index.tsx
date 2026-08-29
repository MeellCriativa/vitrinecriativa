import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Palette,
  Package,
  MessageCircle,
  Truck,
  Link2,
  LayoutDashboard,
  Download,
  MapPin,
  Check,
  ChevronDown,
  Heart,
} from "lucide-react";

import mockupPhone from "@/assets/mockup-phone.png";
import mockupDesktop from "@/assets/mockup-desktop.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vitrine Criativa — Catálogo online lindo para o seu trabalho" },
      {
        name: "description",
        content:
          "A Vitrine Criativa cria seu catálogo online personalizado para produtos digitais e físicos: sua identidade, WhatsApp, frete Melhor Envio e link próprio.",
      },
      { property: "og:title", content: "Vitrine Criativa — por Meell Criativa" },
      {
        property: "og:description",
        content:
          "Seu trabalho merece uma vitrine tão linda quanto ele. Monte seu catálogo online em minutos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LINKS = {
  mensal: "https://pay.cakto.com.br/3cmcdku",
  trimestral: "https://pay.cakto.com.br/3f86x7f_1070378",
  anual: "https://pay.cakto.com.br/x6s5mes",
};

const beneficios = [
  { icon: Sparkles, title: "Catálogo personalizado", text: "Organize seus produtos em uma vitrine linda, do seu jeitinho." },
  { icon: Palette, title: "Cores e identidade da marca", text: "Escolha cores, capa e logo para tudo respirar a sua marca." },
  { icon: Package, title: "Digitais e físicos", text: "Venda e-books, artes, encomendas e produtos artesanais no mesmo lugar." },
  { icon: MessageCircle, title: "Integração com WhatsApp", text: "O pedido chega direto na sua conversa, prontinho para fechar." },
  { icon: Truck, title: "Frete com Melhor Envio", text: "Sua cliente calcula o frete na hora e escolhe a modalidade." },
  { icon: Link2, title: "Link próprio para compartilhar", text: "Um link só seu para colocar na bio e mandar para clientes." },
  { icon: LayoutDashboard, title: "Painel para administrar", text: "Cadastre, edite e acompanhe tudo em um painel simples." },
];

const passos = [
  { n: "01", title: "Criar conta", text: "Leva menos de um minutinho, sem complicação." },
  { n: "02", title: "Personalizar", text: "Cores, logo, capa e textos com a cara da sua marca." },
  { n: "03", title: "Cadastrar produtos", text: "Fotos, descrição, preço e variações — digitais ou físicos." },
  { n: "04", title: "Compartilhar o link", text: "Coloque na bio e comece a receber pedidos hoje." },
];

const faq = [
  { q: "Preciso saber mexer com tecnologia?", a: "Não! A Vitrine foi feita para ser simples: você preenche, escolhe as cores e pronto. Se souber usar o Instagram, você consegue." },
  { q: "Serve para produtos digitais?", a: "Sim. E-books, artes, planners, templates e arquivos podem ser vendidos e entregues direto pela sua Vitrine." },
  { q: "E para produtos físicos e encomendas?", a: "Também! Você cadastra os produtos, e a cliente calcula o frete pelo Melhor Envio ou fala com você pelo WhatsApp." },
  { q: "Como funciona o pagamento das clientes?", a: "Os pedidos chegam para você organizadinhos, e você combina o pagamento do jeito que já trabalha." },
  { q: "Posso começar de graça?", a: "Pode sim. O plano FREE deixa você montar sua Vitrine e sentir na prática antes de assinar." },
  { q: "Posso cancelar quando quiser?", a: "Claro. Sem fidelidade e sem letras miúdas — você fica só enquanto fizer sentido." },
];

function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="animate-blob absolute -right-16 top-40 h-80 w-80 rounded-full bg-pink/40 blur-3xl [animation-delay:-4s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-lilac-soft/70 blur-3xl [animation-delay:-8s]" />
    </div>
  );
}

function ShinyButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`btn-shine group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-base font-bold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-15px_oklch(0.62_0.19_305_/_45%)] active:translate-y-0 ${className}`}
      style={{ backgroundImage: "var(--gradient-primary)" }}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </a>
  );
}

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

function Index() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <main className="relative overflow-x-hidden bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <Blobs />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up text-center md:text-left">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-secondary-foreground shadow-card">
              <Heart className="h-3.5 w-3.5 text-pink-deep" /> Vitrine Criativa · por Meell Criativa
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl md:text-6xl">
              Seu trabalho merece uma <span className="text-gradient">vitrine tão linda</span> quanto ele 💜
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0">
              A Vitrine Criativa é o seu catálogo online personalizado: reúna produtos digitais e
              físicos em um só lugar, com as cores da sua marca, pedidos pelo WhatsApp, frete
              calculado na hora e um link só seu para compartilhar.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
              <ShinyButton href={LINKS.anual}>
                Criar minha Vitrine <Sparkles className="h-4 w-4" />
              </ShinyButton>
              <a
                href="#planos"
                className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-secondary px-6 py-3 font-display text-sm font-bold text-secondary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-accent"
              >
                Ver planos
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Sem fidelidade · pronta em minutos
            </p>
          </div>

          <div className="relative flex justify-center">
            <div className="animate-float glass rounded-[2.5rem] p-4 shadow-soft">
              <img
                src={mockupPhone}
                alt="Vitrine Criativa aberta no celular mostrando o catálogo de produtos"
                width={800}
                height={1000}
                className="w-64 rounded-[2rem] sm:w-72"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Benefícios */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Tudo o que a sua Vitrine já vem pronta para fazer
          </h2>
          <p className="mt-4 text-muted-foreground">
            Feito para quem cria com carinho e quer vender sem complicação.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((b) => (
            <div
              key={b.title}
              className="glass group rounded-3xl p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-soft"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-primary-foreground shadow-card transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: "var(--gradient-primary)" }}
              >
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Digital ou físico */}
      <Section>
        <div
          className="relative overflow-hidden rounded-[2.5rem] p-8 shadow-card sm:p-12"
          style={{ backgroundImage: "var(--gradient-candy)" }}
        >
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Digital ou físico? A Vitrine é para você.
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Não importa se o que você cria cabe num arquivo ou numa caixinha com laço: a Vitrine
                organiza os dois mundos no mesmo lugar, com a mesma delicadeza.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="glass rounded-3xl p-6 shadow-card transition-transform duration-300 hover:-translate-y-2">
                <Download className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-display text-base font-bold">Produtos digitais</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  E-books, artes, planners, templates e artes personalizadas com entrega simples.
                </p>
              </div>
              <div className="glass rounded-3xl p-6 shadow-card transition-transform duration-300 hover:-translate-y-2">
                <Package className="h-6 w-6 text-pink-deep" />
                <h3 className="mt-4 font-display text-base font-bold">Produtos físicos</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Artesanato, papelaria, encomendas e kits — com frete calculado direto na página.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Melhor Envio */}
      <Section>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="glass order-2 rounded-[2rem] p-8 shadow-soft md:order-1">
            <ol className="space-y-6">
              {[
                { icon: MapPin, t: "A cliente informa o CEP", d: "Direto na página do produto, sem sair da sua Vitrine." },
                { icon: Truck, t: "Vê as opções de frete", d: "As transportadoras disponíveis aparecem com prazo e valor." },
                { icon: Check, t: "Escolhe a modalidade", d: "Ela seleciona o que preferir e finaliza o pedido com você." },
              ].map((s) => (
                <li key={s.t} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold">{s.t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="order-1 md:order-2">
            <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-accent-foreground">
              Integração Melhor Envio
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">
              Frete calculado na hora, sem você fazer conta
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Chega de responder “me passa seu CEP?” a cada mensagem. A sua cliente descobre sozinha
              quanto custa e quanto tempo demora — e você só cuida de embalar com carinho.
            </p>
          </div>
        </div>
      </Section>

      {/* Como funciona */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Como funciona</h2>
          <p className="mt-4 text-muted-foreground">Quatro passinhos e a sua Vitrine está no ar.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p) => (
            <div
              key={p.n}
              className="glass relative rounded-3xl p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-soft"
            >
              <span className="font-display text-4xl font-extrabold text-gradient">{p.n}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Mockups */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Veja a Vitrine por dentro
          </h2>
          <p className="mt-4 text-muted-foreground">
            No celular da sua cliente e no seu painel — bonita dos dois lados.
          </p>
        </div>
        <div className="mt-14 grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div className="glass rounded-[2.5rem] p-5 shadow-soft transition-transform duration-500 hover:-translate-y-2">
            <img
              src={mockupDesktop}
              alt="Painel da Vitrine Criativa aberto no computador"
              width={1000}
              height={750}
              loading="lazy"
              className="w-full rounded-[1.75rem]"
            />
            <p className="px-2 py-4 text-center text-sm text-muted-foreground">
              Painel de administração: produtos, pedidos e personalização.
            </p>
          </div>
          <div className="glass animate-float rounded-[2.5rem] p-5 shadow-soft">
            <img
              src={mockupPhone}
              alt="Catálogo da Vitrine Criativa visto no celular"
              width={800}
              height={1000}
              loading="lazy"
              className="mx-auto w-52 rounded-[1.75rem] sm:w-60"
            />
            <p className="px-2 py-4 text-center text-sm text-muted-foreground">
              A experiência da sua cliente, leve e do seu jeito.
            </p>
          </div>
        </div>
      </Section>

      {/* Planos */}
      <Section id="planos">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Escolha o plano da sua Vitrine
          </h2>
          <p className="mt-4 text-muted-foreground">
            Comece grátis e evolua quando sentir vontade. Sem fidelidade.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          <div className="glass flex flex-col rounded-3xl p-7 shadow-card transition-all duration-300 hover:-translate-y-2">
            <h3 className="font-display text-xl font-bold">FREE</h3>
            <p className="mt-3 font-display text-4xl font-extrabold">R$ 0</p>
            <p className="mt-2 text-sm text-muted-foreground">Para montar e sentir na prática.</p>
            <a
              href={LINKS.anual}
              className="mt-7 inline-flex items-center justify-center rounded-full border border-primary/30 bg-secondary px-6 py-3 font-display text-sm font-bold text-secondary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-accent"
            >
              Começar grátis
            </a>
          </div>

          <div className="glass flex flex-col rounded-3xl p-7 shadow-card transition-all duration-300 hover:-translate-y-2">
            <h3 className="font-display text-xl font-bold">Mensal</h3>
            <p className="mt-3 font-display text-4xl font-extrabold">Mensal</p>
            <p className="mt-2 text-sm text-muted-foreground">Flexível, mês a mês.</p>
            <a
              href={LINKS.mensal}
              className="mt-7 inline-flex items-center justify-center rounded-full border border-primary/30 bg-secondary px-6 py-3 font-display text-sm font-bold text-secondary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-accent"
            >
              Assinar mensal
            </a>
          </div>

          <div className="glass flex flex-col rounded-3xl p-7 shadow-card transition-all duration-300 hover:-translate-y-2">
            <h3 className="font-display text-xl font-bold">Trimestral</h3>
            <p className="mt-3 font-display text-4xl font-extrabold">3 meses</p>
            <p className="mt-2 text-sm text-muted-foreground">Um respiro a mais para crescer.</p>
            <a
              href={LINKS.trimestral}
              className="mt-7 inline-flex items-center justify-center rounded-full border border-primary/30 bg-secondary px-6 py-3 font-display text-sm font-bold text-secondary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-accent"
            >
              Assinar trimestral
            </a>
          </div>

          {/* Anual destaque */}
          <div className="relative flex flex-col rounded-[2rem] p-[2px] shadow-soft transition-all duration-300 hover:-translate-y-3"
            style={{ backgroundImage: "var(--gradient-primary)" }}
          >
            <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-pink-deep px-4 py-1 text-xs font-bold text-primary-foreground shadow-card">
              Mais vendido
            </span>
            <div className="flex h-full flex-col rounded-[1.9rem] bg-card p-7">
              <h3 className="font-display text-xl font-bold">Anual</h3>
              <p className="mt-3 font-display text-4xl font-extrabold text-gradient">R$ 8,33</p>
              <p className="text-sm font-semibold text-muted-foreground">por mês no cartão</p>
              <p className="mt-3 text-sm text-muted-foreground">
                O mais vantajoso: um ano inteiro de Vitrine por menos que um café por mês.
              </p>
              <div className="mt-7">
                <ShinyButton href={LINKS.anual} className="w-full animate-float px-6 py-3.5 text-sm">
                  Quero o plano anual ✨
                </ShinyButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Perguntas frequentes</h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faq.map((f, i) => (
            <div key={f.q} className="glass overflow-hidden rounded-3xl shadow-card">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold transition-colors hover:text-primary"
              >
                {f.q}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA final */}
      <Section>
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center shadow-soft sm:px-12">
          <Blobs />
          <div className="glass relative rounded-[2rem] px-6 py-12 sm:px-12">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Seu trabalho já é incrível. Agora ele merece uma{" "}
              <span className="text-gradient">Vitrine à altura</span>. ✨
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Garanta o plano anual e tenha um ano inteiro de vitrine por apenas R$ 8,33 por mês no
              cartão.
            </p>
            <div className="mt-9 flex justify-center">
              <ShinyButton href={LINKS.anual} className="animate-float">
                Criar minha Vitrine <Heart className="h-4 w-4" />
              </ShinyButton>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-border px-5 py-10 text-center">
        <p className="font-display text-sm font-bold">
          Vitrine Criativa — <span className="text-gradient">por Meell Criativa</span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Feito com carinho para quem cria com carinho 💜
        </p>
      </footer>
    </main>
  );
}
