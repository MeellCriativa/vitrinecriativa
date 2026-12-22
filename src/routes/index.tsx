import { createFileRoute } from "@tanstack/react-router";
import {
  ShoppingBag,
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
  Package,
  MessageCircle,
  LayoutDashboard,
  Palette,
  Share2,
  QrCode,
  FolderOpen,
  ClipboardList,
  Coins,
  ChevronRight,
  Heart,
  Sparkles,
  BadgeCheck,
  CreditCard,
  Store,
  Truck,
  Warehouse,
} from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQ_ITEMS } from "@/lib/faq";
import {
  PLANS,
  LIFETIME_PAYMENT_URL,
  TERMS_URL,
  PRIVACY_URL,
  WHATSAPP_URL,
  isConfiguredUrl,
} from "@/lib/sales-config";
import { useViewContentOnce } from "@/hooks/use-view-content-once";
import mascot from "@/assets/mascote-transparente.webp";
import catalog from "@/assets/tela-catalogo.webp.asset.json";
import dashboard from "@/assets/tela-painel.webp.asset.json";
import products from "@/assets/tela-produtos.webp.asset.json";
import orders from "@/assets/tela-pedidos.webp.asset.json";
import customization from "@/assets/tela-personalizacao.webp.asset.json";
import payments from "@/assets/tela-pagamentos.webp.asset.json";
import demonstration from "@/assets/demonstracao.mp4.asset.json";
import customerVideos from "@/assets/videos-clientes.asset.json";

const title = "Transforme cada visita em uma oportunidade de venda | Vitrine Criativa";
const description =
  "Crie uma vitrine digital profissional, receba pagamentos pelo checkout, acompanhe novas vendas e deixe seus clientes comprarem sozinhos. Por Meell Criativa.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.46 0 .1 5.35.1 11.94c0 2.1.55 4.15 1.6 5.95L0 24l6.26-1.64a11.94 11.94 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.46-8.41ZM12.04 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.51.71.3 1.27.48 1.7.62.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function Action({
  url,
  children,
  className,
  label,
}: {
  url: string;
  children: ReactNode;
  className: string;
  label: string;
}) {
  if (!isConfiguredUrl(url)) {
    return (
      <Button disabled className={className} aria-label={label} title="Link ainda não informado">
        {children}
      </Button>
    );
  }
  return (
    <Button asChild className={className}>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
        {children}
      </a>
    </Button>
  );
}

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="vc-phone">
      <div className="vc-phone-speaker" aria-hidden="true" />
      <div className="vc-phone-screen">
        <img
          src={src}
          alt={alt}
          width={478}
          height={850}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
    </div>
  );
}

function HeroPhone() {
  const products = [
    { name: "Colar Aurora", price: "89,90", image: "/showcase-acessorios.webp" },
    { name: "Kit Botânico", price: "59,90", image: "/showcase-beleza.webp" },
    { name: "Caixa de doces", price: "42,00", image: "/showcase-doces.webp" },
  ];

  return (
    <div className="vc-phone vc-phone-live">
      <div className="vc-phone-speaker" aria-hidden="true" />
      <div className="vc-phone-screen vc-phone-live-screen">
        <div className="vc-phone-live-content">
          <div className="vc-live-store-header">
            <span className="vc-live-store-monogram">A</span>
            <span>
              <strong>Ateliê Aurora</strong>
              <small>feito à mão, com carinho</small>
            </span>
            <span className="vc-live-menu" aria-hidden="true">
              •••
            </span>
          </div>
          <img
            className="vc-live-cover"
            src="/showcase-moda.webp"
            alt=""
            width={912}
            height={1152}
          />
          <div className="vc-live-intro">
            <strong>Peças para contar histórias</strong>
            <span>Novidades escolhidas para você ✨</span>
          </div>
          <div className="vc-live-products">
            {products.map((product) => (
              <article className="vc-live-product" key={product.name}>
                <img src={product.image} alt="" width={912} height={1152} />
                <strong>{product.name}</strong>
                <span>R$ {product.price}</span>
              </article>
            ))}
          </div>
          <div className="vc-live-share">♡ Compartilhe sua vitrine</div>
        </div>
      </div>
    </div>
  );
}

function CountUp({ target }: { target: number }) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1000;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        setValue(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span className="vc-count-up-value" ref={valueRef}>
      {value.toLocaleString("pt-BR")}
    </span>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="vc-section-heading">
      <p className="vc-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="vc-description">{text}</p>}
    </div>
  );
}
const benefits = [
  {
    icon: Package,
    title: "Catálogo digital",
    text: "Seus produtos organizados em um só lugar, prontos para serem descobertos.",
  },
  {
    icon: ClipboardList,
    title: "Pedidos",
    text: "Acompanhe os pedidos recebidos e mantenha as informações centralizadas.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Facilite o contato entre seus clientes e sua loja.",
  },
  {
    icon: FolderOpen,
    title: "Categorias",
    text: "Deixe a navegação mais simples para quem procura seu próximo favorito.",
  },
  {
    icon: Share2,
    title: "Compartilhamento",
    text: "Divulgue sua loja por um único link, nas redes sociais e nas conversas.",
  },
  {
    icon: QrCode,
    title: "QR Code",
    text: "Leve o link da sua vitrine para embalagens, cartões e materiais impressos.",
  },
];

const storeCategories = [
  "Moda",
  "Beleza",
  "Semijoias",
  "Doces",
  "Artesanato",
  "Papelaria",
  "Decoração",
  "Produtos digitais",
];

const catalogOptionGroups = [
  {
    icon: CreditCard,
    title: "Checkout e pagamentos",
    options: [
      "Checkout com Pix, QR Code e integração com Mercado Pago",
      "Recebimento direto na sua chave Pix ou conta Mercado Pago",
      "QR Code exclusivo da sua vitrine, criado pelo painel",
    ],
  },
  {
    icon: Store,
    title: "Vitrine e catálogo",
    options: [
      "Cadastre quantos produtos e fotos de banner quiser",
      "Endereço personalizado para compartilhar sua loja",
      "Link direto para o WhatsApp e integração com catálogo do WhatsApp",
      "Vitrine em português, inglês e espanhol",
      "Conversor de preços para moedas do mundo todo",
    ],
  },
  {
    icon: Truck,
    title: "Frete e entregas",
    options: [
      "Cálculo de frete pelo CEP diretamente no checkout",
      "Frete somado aos produtos para mostrar o total da compra",
      "Melhor Envio para etiquetas e despacho dos produtos",
      "Entrega automática de produtos digitais por e-mail",
    ],
  },
  {
    icon: Warehouse,
    title: "Pedidos e gestão",
    options: [
      "Controle de estoque pelo painel da loja",
      "Notificações de novas vendas no celular",
      "Pedidos e informações da loja organizados em um só lugar",
      "E muito mais para sua loja crescer no seu ritmo",
    ],
  },
];
const features = [
  {
    icon: LayoutDashboard,
    label: "PAINEL ADMINISTRATIVO",
    title: "Sua loja organizada em um só lugar.",
    text: "Uma visão central da sua loja, com acesso às ferramentas e às informações que fazem parte da sua rotina.",
    points: [
      "Visão geral da loja",
      "Quantidade de produtos cadastrados",
      "Acesso rápido às ferramentas",
    ],
    image: dashboard.url,
    alt: "Captura real do painel administrativo da Meell Criativa",
  },
  {
    icon: Package,
    label: "PRODUTOS E CATEGORIAS",
    title: "Cadastre, edite e organize seus produtos.",
    text: "Fotos, nomes, descrições e preços em um catálogo pensado para apresentar o que você faz de melhor.",
    points: [
      "Cadastro e edição de produtos",
      "Fotos, descrições e preços",
      "Organização do catálogo",
    ],
    image: products.url,
    alt: "Captura real da lista de produtos da Meell Criativa",
  },
  {
    icon: Palette,
    label: "PERSONALIZAÇÃO",
    title: "Sua loja com a sua identidade.",
    text: "Uma vitrine que combina com sua marca. Personalize a apresentação e deixe cada detalhe com a sua cara.",
    points: ["Logotipo e imagem de capa", "Cores da sua marca", "Configurações da loja"],
    image: customization.url,
    alt: "Captura real das configurações de cores e logotipo da loja",
  },
  {
    icon: ClipboardList,
    label: "PEDIDOS",
    title: "Acompanhe seus pedidos com mais organização.",
    text: "Consulte as solicitações recebidas e acompanhe as informações dos pedidos pelo painel.",
    points: ["Pedidos em um só lugar", "Consulta dos detalhes", "Organização por situação"],
    image: orders.url,
    alt: "Captura real do painel de pedidos da Meell Criativa",
  },
  {
    icon: Coins,
    label: "MOEDA E CONFIGURAÇÕES",
    title: "Mais possibilidades para a sua loja.",
    text: "Configure a moeda principal e consulte as opções de pagamento disponíveis para sua vitrine, sem confundir a apresentação de preços com pagamentos internacionais.",
    points: [
      "Moeda principal da loja",
      "Configurações de pagamento",
      "Opções disponíveis na plataforma",
    ],
    image: payments.url,
    alt: "Captura real das configurações de pagamento da loja",
  },
];
function Index() {
  const plansRef = useViewContentOnce<HTMLDivElement>();
  return (
    <main className="vc-page">
      <header className="vc-nav">
        <div className="vc-container vc-nav-inner">
          <a href="#inicio" className="vc-brand">
            <span className="vc-brand-icon">
              <ShoppingBag aria-hidden="true" />
            </span>
            <span>
              Vitrine Criativa<small>por Meell Criativa</small>
            </span>
          </a>
          <nav aria-label="Navegação principal" className="vc-nav-links">
            <a href="#vitrines">Vitrines</a>
            <a href="#recursos">Recursos</a>
            <a href="#planos">Planos</a>
          </nav>
          <a href="#planos" className="vc-button vc-button-small">
            Planos a partir de R$ 49,90 <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>
      <section id="inicio" className="vc-hero vc-container">
        <div className="vc-hero-copy">
          <p className="vc-eyebrow">
            <span className="vc-dot" /> SUA LOJA VENDENDO POR VOCÊ, 24 HORAS POR DIA
          </p>
          <h1>
            Transforme cada visita em uma oportunidade de venda.{" "}
            <em>Sem viver preso ao atendimento!</em>
          </h1>
          <p className="vc-description">
            Crie sua vitrine digital profissional, apresente seus produtos e permita que seus
            clientes comprem sozinhos, finalizando o pagamento diretamente pelo checkout via Pix ou
            QR Code. Receba notificações de novas vendas no celular e venda 24 horas por dia, sem
            precisar conversar com cada cliente e sem mensalidade!
          </p>
          <div className="vc-cta-row">
            <Action
              url={LIFETIME_PAYMENT_URL}
              className="vc-button"
              label="Quero o plano vitalício — R$ 69,90"
            >
              QUERO VENDER 24H — R$ 69,90 <ArrowUpRight aria-hidden="true" />
            </Action>
            <a href="#demonstracao" className="vc-button vc-button-outline">
              VER COMO FUNCIONA <ChevronRight aria-hidden="true" />
            </a>
          </div>
          <div className="vc-hero-notes">
            <span>
              <Check /> Sem mensalidade
            </span>
            <span>
              <Check /> Pagamento direto no checkout
            </span>
          </div>
        </div>
        <div className="vc-hero-visual">
          <span className="vc-visual-label">Feita para a sua marca</span>
          <HeroPhone />
          <div className="vc-float-card vc-float-top">
            <Palette />
            <span>
              Do seu jeito<small>Sua identidade em cada detalhe</small>
            </span>
          </div>
          <div className="vc-float-card vc-float-bottom">
            <Share2 />
            <span>
              Um link. Sua loja inteira.<small>Pronta para compartilhar</small>
            </span>
          </div>
          <div
            className="vc-sale-toast vc-sale-toast-one"
            aria-label="Prévia ilustrativa de notificação de venda"
          >
            <span className="vc-sale-icon">
              <ShoppingBag aria-hidden="true" />
            </span>
            <span>
              <small>PRÉVIA DE NOTIFICAÇÃO</small>
              <strong>Nova venda recebida!</strong>
              <small>Seu pedido chegou à vitrine</small>
            </span>
            <span className="vc-sale-check">
              <Check aria-hidden="true" />
            </span>
          </div>
          <div
            className="vc-sale-toast vc-sale-toast-two"
            aria-label="Prévia ilustrativa de novo pedido"
          >
            <span className="vc-sale-icon">
              <Heart aria-hidden="true" />
            </span>
            <span>
              <small>VITRINE CRIATIVA</small>
              <strong>Mais um pedido no painel</strong>
              <small>Novas vendas, sem perder nenhuma</small>
            </span>
            <span className="vc-sale-check">
              <Check aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>
      <div className="vc-trust-strip">
        <div className="vc-container">
          <span className="vc-proof-stat">
            <strong>
              <CountUp target={1000} />
              <span className="vc-proof-plus">+</span>
            </strong>{" "}
            vitrines criativas vendendo
          </span>
          <span className="vc-proof-divider" aria-hidden="true" />
          <span className="vc-proof-stat">
            <strong>
              <CountUp target={5000} />
              <span className="vc-proof-plus">+</span>
            </strong>{" "}
            produtos cadastrados
          </span>
          <span className="vc-proof-divider" aria-hidden="true" />
          <span>
            <Heart /> Feita com carinho pela Meell Criativa
          </span>
        </div>
      </div>
      <section id="vitrines" className="vc-section vc-showcase-section">
        <div className="vc-container">
          <SectionTitle
            eyebrow="UM ESPAÇO PARA CADA IDEIA"
            title="Imagine sua loja assim."
            text="Vitrines ilustrativas inspiradas em negócios criativos — personalize cores, capa e produtos para contar a história da sua marca."
          />
          <div className="vc-storefront-grid">
            {[
              {
                type: "Moda & acessórios",
                image: "/showcase-moda.webp",
                alt: "Composição profissional de moda feminina, bolsa, acessórios e roupa em tons suaves",
              },
              {
                type: "Beleza & autocuidado",
                image: "/showcase-beleza.webp",
                alt: "Produtos de beleza e skincare em uma composição rosa e lilás",
              },
              {
                type: "Doces & confeitaria",
                image: "/showcase-doces.webp",
                alt: "Brigadeiros e macarons artesanais em uma composição delicada",
              },
              {
                type: "Acessórios & semijoias",
                image: "/showcase-acessorios.webp",
                alt: "Semijoias douradas e pérolas em uma composição floral",
              },
            ].map((store) => (
              <article className="vc-storefront-card" key={store.type}>
                <img
                  className="vc-storefront-image"
                  src={store.image}
                  alt={store.alt}
                  width={912}
                  height={1152}
                  loading="lazy"
                  decoding="async"
                />
                <span className="vc-store-category">{store.type}</span>
              </article>
            ))}
          </div>
          <div
            className="vc-category-orbit"
            role="group"
            aria-label="Categorias atendidas pela Vitrine Criativa"
          >
            <div className="vc-category-orbit-center">
              <Sparkles aria-hidden="true" />
              <strong>Sua ideia</strong>
              <span>cabe aqui</span>
            </div>
            <div className="vc-category-orbit-ring">
              {storeCategories.map((category, index) => {
                const angle = index * (360 / storeCategories.length);
                return (
                  <span
                    className="vc-category-orbit-position"
                    key={category}
                    style={
                      {
                        "--orbit-angle": `${angle}deg`,
                        "--counter-angle": `${-angle}deg`,
                      } as CSSProperties
                    }
                  >
                    <span className="vc-category-orbit-pill">
                      <Sparkles aria-hidden="true" />
                      {category}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section id="demonstracao" className="vc-section vc-container">
        <SectionTitle
          eyebrow="UMA VITRINE QUE VALORIZA SUA MARCA"
          title="Veja como sua loja pode ficar."
          text="Seus produtos organizados em uma vitrine digital bonita, profissional e disponível para seus clientes."
        />
        <div className="vc-demo">
          <div className="vc-demo-copy">
            <span className="vc-pill">Demonstração real</span>
            <h3>O seu catálogo, com uma apresentação que faz a diferença.</h3>
            <p>
              Identidade visual, fotos, preços e navegação: tudo reunido para o cliente conhecer sua
              loja com mais facilidade.
            </p>
            <ul className="vc-checks">
              <li>
                <Check /> Produtos e preços em um só lugar
              </li>
              <li>
                <Check /> Cores e identidade da sua marca
              </li>
              <li>
                <Check /> Um endereço para compartilhar
              </li>
            </ul>
            <a href="#planos" className="vc-text-link">
              Quero uma vitrine assim <ArrowRight />
            </a>
          </div>
          <Phone src={catalog.url} alt="Demonstração real do catálogo público da Meell Criativa" />
          <Phone src={products.url} alt="Demonstração real dos produtos cadastrados no painel" />
        </div>
        <p className="vc-caption">
          Capturas extraídas do vídeo real de apresentação da Vitrine Criativa.
        </p>
      </section>
      <section className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="MENOS MENSAGENS REPETIDAS. MAIS TEMPO PARA CRIAR."
            title="Sua rotina não precisa ser uma sequência de mensagens e perguntas repetidas."
          />
          <div className="vc-problem-grid">
            {[
              "Enviar fotos de produtos individualmente",
              "Procurar preços em conversas antigas",
              "Responder sempre sobre disponibilidade",
              "Atualizar informações manualmente",
              "Organizar pedidos em conversas",
              "Perder oportunidades por falta de organização",
            ].map((text, i) => (
              <div className="vc-problem" key={text}>
                <span>0{i + 1}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="vc-problem-footer">
            Enquanto você perde tempo organizando informações, poderia estar cuidando do{" "}
            <strong>crescimento da sua loja.</strong>
          </p>
        </div>
      </section>
      <section className="vc-section vc-container">
        <SectionTitle
          eyebrow="SIMPLES PARA VOCÊ. FÁCIL PARA SEU CLIENTE."
          title="Um único link. Sua loja inteira disponível para seus clientes."
          text="Troque as informações espalhadas por uma experiência organizada, com a identidade do seu negócio."
        />
        <div className="vc-benefit-grid">
          {benefits.map(({ icon: Icon, title: name, text }) => (
            <article className="vc-card" key={name}>
              <span className="vc-icon">
                <Icon />
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="vc-section vc-container">
        <SectionTitle
          eyebrow="UMA NOVA FORMA DE APRESENTAR SEU TRABALHO"
          title="Antes e depois da Vitrine Criativa."
        />
        <div className="vc-compare-grid">
          <article className="vc-compare">
            <span className="vc-eyebrow">SEM UMA VITRINE ORGANIZADA</span>
            <h3>Mais trabalho. Menos clareza.</h3>
            <ul>
              {[
                "Produtos espalhados em conversas",
                "Fotos enviadas individualmente",
                "Dificuldade para atualizar preços",
                "Informações desorganizadas",
                "Perguntas repetidas dos clientes",
                "Mais tarefas manuais",
              ].map((text) => (
                <li key={text}>
                  <X />
                  {text}
                </li>
              ))}
            </ul>
          </article>
          <article className="vc-compare vc-compare-good">
            <span className="vc-eyebrow">COM A VITRINE CRIATIVA</span>
            <h3>Uma loja pronta para ser descoberta.</h3>
            <ul>
              {[
                "Produtos organizados em catálogo",
                "Um único link para compartilhar",
                "Informações centralizadas",
                "Categorias organizadas",
                "Pedidos acompanhados pelo painel",
                "Personalização da identidade visual",
              ].map((text) => (
                <li key={text}>
                  <Check />
                  {text}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <section id="como-funciona" className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="DO PRIMEIRO PASSO AO PRIMEIRO LINK"
            title="Em 4 passos simples, sua vitrine está pronta."
          />
          <div className="vc-step-grid">
            {[
              ["Crie sua conta", "Adquira seu acesso e finalize seu cadastro com a equipe."],
              ["Cadastre seus produtos", "Adicione fotos, nomes, descrições, preços e categorias."],
              ["Personalize sua loja", "Configure sua identidade visual, cores, logotipo e capa."],
              [
                "Compartilhe seu link",
                "Divulgue sua vitrine e apresente seus produtos aos clientes.",
              ],
            ].map(([name, text], i) => (
              <article key={name} className="vc-step">
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="vc-centered">
            <a href="#planos" className="vc-button">
              QUERO COMEÇAR AGORA <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section id="recursos" className="vc-section vc-container">
        <SectionTitle
          eyebrow="UM CATÁLOGO COMPLETO, SEM COMPLICAÇÃO"
          title="Todas as ferramentas para sua loja vender melhor."
          text="Do primeiro clique ao pedido entregue: veja as opções disponíveis para apresentar, vender e organizar seus produtos em um só lugar."
        />
        {features.map(({ icon: Icon, label, title: name, text, points, image, alt }, i) => (
          <article className={`vc-feature ${i % 2 ? "vc-feature-reverse" : ""}`} key={label}>
            <div className="vc-feature-image">
              <Phone src={image} alt={alt} />
            </div>
            <div className="vc-feature-copy">
              <span className="vc-icon">
                <Icon />
              </span>
              <p className="vc-eyebrow">{label}</p>
              <h3>{name}</h3>
              <p>{text}</p>
              <ul className="vc-checks">
                {points.map((point) => (
                  <li key={point}>
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
              <a href="#planos" className="vc-text-link">
                Conhecer os planos <ArrowRight />
              </a>
            </div>
          </article>
        ))}
        <div className="vc-catalog-options-grid">
          {catalogOptionGroups.map(({ icon: Icon, title: name, options }) => (
            <article className="vc-catalog-option-card" key={name}>
              <span className="vc-catalog-option-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{name}</h3>
              <ul>
                {options.map((option) => (
                  <li key={option}>
                    <Check aria-hidden="true" />
                    <span>{option}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="vc-caption">
          Recursos de pagamento, entrega e conversão são configurados conforme as integrações
          habilitadas em cada loja.
        </p>
      </section>
      <section className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="NÃO É SÓ UM CATÁLOGO. É A SUA MARCA."
            title="Sua marca merece uma apresentação profissional."
            text="Do logotipo às cores, personalize a apresentação da sua loja e dê ao seu trabalho o espaço que ele merece."
          />
          <div className="vc-personalize">
            <Phone src={customization.url} alt="Tela real de personalização de logotipo e cores" />
            <div>
              <span className="vc-icon">
                <Palette />
              </span>
              <h3>Uma vitrine que tem a sua cara.</h3>
              <p>
                Escolha sua identidade visual e mantenha o catálogo alinhado ao seu negócio. Você
                cria. A Vitrine ajuda a apresentar.
              </p>
              <a href="#planos" className="vc-button">
                QUERO MINHA VITRINE <ArrowUpRight />
              </a>
            </div>
            <Phone
              src={catalog.url}
              alt="Resultado real da personalização no catálogo da Meell Criativa"
            />
          </div>
        </div>
      </section>
      <section className="vc-section vc-container">
        <SectionTitle
          eyebrow="VEJA A VITRINE EM AÇÃO"
          title="Conheça por dentro. Inspire-se por fora."
          text="Assista à apresentação e veja as experiências compartilhadas pelas nossas clientes."
        />
        <div className="vc-video-grid">
          <figure>
            <video
              src={demonstration.url}
              poster={dashboard.url}
              width={478}
              height={850}
              controls
              preload="none"
              playsInline
              aria-label="Vídeo demonstrativo do Vitrine Criativa"
            />
            <figcaption>Conheça as ferramentas da Vitrine Criativa</figcaption>
          </figure>
          {customerVideos.map((video) => (
            <figure key={video.url}>
              <video
                src={video.url}
                poster={video.poster}
                width={478}
                height={850}
                controls
                preload="none"
                playsInline
                aria-label={video.title}
              />
              <figcaption>{video.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="planos" className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="ESCOLHA SEU PRÓXIMO PASSO"
            title="Anual ou Vitalício: qual combina com você?"
            text="Anual: 12 meses por R$ 49,90. Vitalício: pagamento único de R$ 69,90, sem renovação e com suporte 24 horas."
          />
          <div ref={plansRef} className="vc-plan-grid">
            {PLANS.map((plan) => (
              <article className={`vc-plan ${plan.lifetime ? "vc-plan-best" : ""}`} key={plan.name}>
                {plan.lifetime && <span className="vc-plan-badge">MELHOR ESCOLHA</span>}
                <span className="vc-eyebrow">PLANO {plan.name.toUpperCase()}</span>
                <h3>
                  {plan.lifetime ? "Sua vitrine, para ficar." : "Um ano de novas possibilidades."}
                </h3>
                <p>
                  {plan.lifetime
                    ? "Acesso vitalício com pagamento único, suporte 24 horas e todas as ferramentas para sua loja crescer."
                    : "Acesso completo à sua vitrine digital durante 12 meses, com ferramentas para organizar e vender."}
                </p>
                <div className="vc-plan-price">
                  <span>R$</span>
                  {(plan.priceInCents / 100).toFixed(2).replace(".", ",")}
                  <small>{plan.lifetime ? "acesso vitalício" : "por ano"}</small>
                </div>
                <ul className="vc-checks">
                  {[
                    plan.lifetime
                      ? "Acesso para sempre, sem renovação anual"
                      : "Acesso durante 12 meses",
                    "Vitrine personalizada com sua marca",
                    "Catálogo de produtos e pedidos organizados",
                    "Checkout com Pix, boleto e cartão de crédito",
                    "Integração de envio pelo Melhor Envio",
                    "Entrega automática de produtos digitais por e-mail",
                    "Notificações de novas vendas",
                    ...(plan.lifetime ? ["Suporte 24 horas, todos os dias"] : []),
                  ].map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
                {plan.lifetime && (
                  <div className="vc-plan-mascot">
                    <img
                      src={mascot}
                      alt="Mascotinha da Meell Criativa convidando você a escolher o Vitalício"
                      width={720}
                      height={989}
                      loading="lazy"
                    />
                    <p>
                      <Sparkles aria-hidden="true" />
                      Sua loja trabalhando por você. Bora começar?
                    </p>
                  </div>
                )}
                <Action url={plan.url} className="vc-button" label={plan.button}>
                  {plan.button}
                  <ArrowUpRight />
                </Action>
              </article>
            ))}
          </div>
          <div className="vc-activation">
            <MessageCircle />
            <div>
              <h3>Comprou? Agora é só finalizar seu cadastro!</h3>
              <p>
                Depois da compra, envie o comprovante pelo WhatsApp para criarmos seu cadastro e
                liberarmos o acesso.
              </p>
            </div>
            <Action
              url={WHATSAPP_URL}
              className="vc-button vc-button-outline"
              label="Finalizar meu cadastro pelo WhatsApp"
            >
              Finalizar meu cadastro <ArrowUpRight />
            </Action>
          </div>
        </div>
      </section>
      <section id="faq" className="vc-section vc-container vc-faq">
        <SectionTitle eyebrow="PODE PERGUNTAR" title="Um pouco mais de clareza antes de começar." />
        <Accordion type="single" collapsible>
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>
                <p>{item.answer}</p>
                {item.bullets && (
                  <ul>
                    {item.bullets.map((b) => (
                      <li key={b.label}>
                        <strong>{b.label}:</strong> {b.text}
                      </li>
                    ))}
                  </ul>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <section className="vc-final">
        <span className="vc-final-orbit vc-final-orbit-one" aria-hidden="true" />
        <span className="vc-final-orbit vc-final-orbit-two" aria-hidden="true" />
        <span className="vc-final-sparkle vc-final-sparkle-one" aria-hidden="true">
          ✦
        </span>
        <span className="vc-final-sparkle vc-final-sparkle-two" aria-hidden="true">
          ✧
        </span>
        <div className="vc-container">
          <span className="vc-eyebrow">SEU TRABALHO MERECE SER VISTO</span>
          <h2>
            Seu talento merece
            <br />
            <em>uma vitrine à altura.</em>
          </h2>
          <p>
            Apresente seus produtos, receba pagamentos pelo checkout e deixe sua loja pronta para
            vender enquanto você faz o que ama.
          </p>
          <div className="vc-cta-row">
            {PLANS.map((plan) => (
              <Action
                key={plan.name}
                url={plan.url}
                className={`vc-button ${plan.lifetime ? "" : "vc-button-outline"}`}
                label={
                  plan.lifetime
                    ? "QUERO ACESSO VITALÍCIO — R$ 69,90"
                    : "QUERO MINHA VITRINE — R$ 49,90/ANO"
                }
              >
                {plan.lifetime
                  ? "QUERO ACESSO VITALÍCIO — R$ 69,90"
                  : "QUERO MINHA VITRINE — R$ 49,90/ANO"}
                <ArrowUpRight />
              </Action>
            ))}
          </div>
        </div>
      </section>
      <footer className="vc-footer vc-container">
        <div className="vc-footer-top">
          <div>
            <a href="#inicio" className="vc-brand">
              <ShoppingBag />
              <span>
                Vitrine Criativa<small>por Meell Criativa</small>
              </span>
            </a>
            <p>
              Um espaço para organizar sua loja
              <br />e valorizar o que você cria.
            </p>
          </div>
          <nav aria-label="Links do rodapé">
            <a href="#inicio">Página inicial</a>
            <a href="#planos">Planos e preços</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Contato pelo WhatsApp
            </a>
            {isConfiguredUrl(TERMS_URL) ? (
              <a href={TERMS_URL}>Termos de uso</a>
            ) : (
              <span aria-disabled="true">Termos de uso — em breve</span>
            )}
            {isConfiguredUrl(PRIVACY_URL) ? (
              <a href={PRIVACY_URL}>Política de privacidade</a>
            ) : (
              <span aria-disabled="true">Política de privacidade — em breve</span>
            )}
          </nav>
        </div>
        <div className="vc-footer-bottom">
          <span>
            © {new Date().getFullYear()} Vitrine Criativa — por Meell Criativa. Todos os direitos
            reservados.
          </span>
          <span>Feita com cuidado, para quem cria.</span>
        </div>
      </footer>
      <div className="vc-quality-seal" aria-label="Selo de qualidade Meell Criativa">
        <BadgeCheck aria-hidden="true" />
        <span>SELO DE QUALIDADE</span>
        <strong>
          MEELL
          <br />
          CRIATIVA
        </strong>
      </div>
      <nav className="vc-floating" aria-label="Compra e atendimento">
        <Action
          url={LIFETIME_PAYMENT_URL}
          className="vc-button"
          label="Quero acesso vitalício — R$ 69,90"
        >
          Plano Vitalício <ArrowUpRight />
        </Action>
        <Action
          url={WHATSAPP_URL}
          className="vc-whatsapp"
          label="Conversar com a Meell Criativa pelo WhatsApp"
        >
          <WhatsAppIcon />
        </Action>
      </nav>
    </main>
  );
}
