import { createFileRoute } from "@tanstack/react-router";
import {
  ShoppingBag,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
  Bell,
  Package,
  LayoutDashboard,
  Palette,
  QrCode,
  ClipboardList,
  ChevronRight,
  ChevronDown,
  Heart,
  Menu,
  Sparkles,
  CreditCard,
  Store,
  Truck,
  Warehouse,
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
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
  TERMS_URL,
  PRIVACY_URL,
  DATA_DELETION_URL,
  WHATSAPP_URL,
  isConfiguredUrl,
} from "@/lib/sales-config";
import { appendCampaignParams } from "@/lib/campaign-attribution";
import { trackInitiateCheckout } from "@/lib/meta-pixel";
import { useViewContentOnce } from "@/hooks/use-view-content-once";
import mascot from "@/assets/mascote-transparente.webp";
import catalog from "@/assets/tela-catalogo.webp.asset.json";
import dashboard from "@/assets/tela-painel.webp.asset.json";
import products from "@/assets/tela-produtos.webp.asset.json";
import orders from "@/assets/tela-pedidos.webp.asset.json";
import customization from "@/assets/tela-personalizacao.webp.asset.json";
import payments from "@/assets/tela-pagamentos.webp.asset.json";
import saleNotification from "@/assets/nova-venda.jpg.asset.json";
import demonstration from "@/assets/demonstracao.mp4.asset.json";
import customerVideos from "@/assets/videos-clientes.asset.json";

const title = "Sua loja apresenta. Seu cliente escolhe. O checkout finaliza. | Vitrine Criativa";
const description =
  "Apresente produtos em uma loja digital organizada. Com o checkout configurado, o cliente pode concluir o pedido na vitrine e você acompanha pelo painel.";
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
function Action({
  url,
  children,
  className,
  label,
  onClick,
}: {
  url: string;
  children: ReactNode;
  className: string;
  label: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  if (!isConfiguredUrl(url)) {
    return (
      <Button disabled className={className} aria-label={label} title="Link ainda não informado">
        {children}
      </Button>
    );
  }
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = appendCampaignParams(url, window.location.search);
    onClick?.(event);
  };
  return (
    <Button asChild className={className}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        onClick={handleClick}
      >
        {children}
      </a>
    </Button>
  );
}

function preserveCampaignOnClick(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.href = appendCampaignParams(event.currentTarget.href, window.location.search);
}

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
  const menu = event.currentTarget.closest("details");
  if (menu) menu.open = false;
}

function scrollToPlans(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById("planos");
  if (!target) return;

  event.preventDefault();
  closeMobileMenu(event);
  if (window.location.hash !== "#planos") {
    window.history.pushState(window.history.state, "", "#planos");
  }
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
  target.focus({ preventScroll: true });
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

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const nextVisible = window.scrollY > 420;
      setVisible((current) => (current === nextVisible ? current : nextVisible));
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="vc-button vc-back-to-top"
      aria-label="Voltar ao topo"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
    >
      <ArrowUp aria-hidden="true" />
      Voltar ao topo!
    </button>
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
const storeCategories = [
  "Moda e acessórios",
  "Cosméticos e beleza",
  "Papelaria personalizada",
  "Doces e confeitaria",
  "Artesanato",
  "Laços, bodies e infantil",
  "Semijoias e acessórios",
  "Decoração e presentes",
  "Produtos digitais",
  "Artigos religiosos",
];

const storefrontExamples = [
  {
    type: "Moda e acessórios",
    image: "/showcase-moda.webp",
    alt: "Fotografia ilustrativa de moda, acessórios e bolsas em tons suaves",
    tabs: ["Novidades", "Roupas", "Acessórios"],
  },
  {
    type: "Beleza e cosméticos",
    image: "/showcase-beleza.webp",
    alt: "Fotografia ilustrativa de cosméticos e produtos de beleza",
    tabs: ["Cuidados", "Maquiagem", "Kits"],
  },
  {
    type: "Doces e confeitaria",
    image: "/showcase-doces.webp",
    alt: "Fotografia ilustrativa de doces e confeitaria artesanal",
    tabs: ["Bolos", "Doces", "Presentes"],
  },
  {
    type: "Semijoias e acessórios",
    image: "/showcase-acessorios.webp",
    alt: "Fotografia ilustrativa de semijoias e acessórios",
    tabs: ["Colares", "Brincos", "Pulseiras"],
  },
];

const SHARED_PLAN_FEATURES = [
  "Catálogo de produtos organizado por categorias",
  "Personalização com logotipo, capa e cores da marca",
  "Link da loja e QR Code para compartilhar",
  "Painel para consultar pedidos e acompanhar vendas",
  "Checkout com meios de pagamento conforme a configuração da loja",
];

const LIFETIME_PLAN_FEATURES = [
  "Link personalizado da loja",
  "Todas as atualizações automáticas do programa",
  "Suporte 24 horas",
  "Geração de etiquetas e envio de produtos físicos com Melhor Envio",
  "Entrega automática por e-mail para produtos digitais",
  "Controle de estoque",
  "Cálculo de frete pelo CEP, somado ao valor dos produtos no checkout",
  "Cupons de desconto personalizados",
  "Datas comemorativas",
  "Pagamentos diretamente na sua chave Pix ou por QR Code",
];

const PLAN_COMPARISON_ROWS = [
  { label: "Acesso à plataforma", annual: "12 meses", lifetime: "Para sempre" },
  { label: "Catálogo, produtos e categorias", annual: true, lifetime: true },
  { label: "Personalização com logotipo, capa e cores", annual: true, lifetime: true },
  { label: "Link e QR Code para compartilhar a loja", annual: true, lifetime: true },
  { label: "Painel de pedidos", annual: true, lifetime: true },
  { label: "Link personalizado da loja", annual: false, lifetime: true },
  { label: "Atualizações automáticas do programa", annual: false, lifetime: true },
  { label: "Suporte 24 horas", annual: false, lifetime: true },
  { label: "Etiquetas e envio pelo Melhor Envio", annual: false, lifetime: true },
  { label: "Entrega automática de produtos digitais por e-mail", annual: false, lifetime: true },
  { label: "Controle de estoque", annual: false, lifetime: true },
  { label: "Frete pelo CEP somado aos produtos no checkout", annual: false, lifetime: true },
  { label: "Cupons de desconto personalizados", annual: false, lifetime: true },
  { label: "Datas comemorativas", annual: false, lifetime: true },
  { label: "Recebimento na chave Pix ou por QR Code", annual: false, lifetime: true },
];

const catalogOptionGroups = [
  {
    icon: CreditCard,
    title: "Checkout e pagamentos",
    options: [
      "Checkout com Pix, QR Code e Mercado Pago, conforme integrações habilitadas",
      "Recebimento na sua chave Pix ou conta Mercado Pago, conforme configuração",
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
      "Conversor para apresentar preços em moedas internacionais",
    ],
  },
  {
    icon: Truck,
    title: "Frete e entregas",
    options: [
      "Cálculo de frete pelo CEP no checkout, quando habilitado",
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
    ],
  },
];

function CountUp({ target }: { target: number }) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setValue(target);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1300;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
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
    icon: CreditCard,
    label: "CHECKOUT E PAGAMENTOS",
    title: "Um caminho simples da escolha à finalização.",
    text: "Com as integrações de pagamento habilitadas, seus clientes podem avançar pelo checkout da própria vitrine. As opções de recebimento variam conforme a configuração de cada loja.",
    points: [
      "Pix e QR Code, conforme configuração",
      "Integração com Mercado Pago",
      "Recebimento na chave ou conta configurada",
    ],
    image: payments.url,
    alt: "Captura real das configurações de pagamento da Vitrine Criativa",
  },
  {
    icon: Bell,
    label: "AVISOS DE VENDA",
    title: "Saiba quando um novo pedido chegar.",
    text: "Acompanhe as vendas pelo painel e receba notificações no celular para ficar por dentro dos pedidos.",
    points: [
      "Notificações de novas vendas no celular",
      "Detalhes dos pedidos reunidos no painel",
      "Mais clareza para acompanhar a rotina da loja",
    ],
    image: saleNotification.url,
    alt: "Captura real da notificação de nova venda da Vitrine Criativa",
  },
];
function Index() {
  const plansRef = useViewContentOnce<HTMLDivElement>();
  const [annualPlan, lifetimePlan] = PLANS;
  const formatPrice = (priceInCents: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
      priceInCents / 100,
    );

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
            <a href="#como-funciona">Como funciona</a>
            <a href="#recursos">Recursos</a>
            <a href="#planos" onClick={scrollToPlans}>
              Planos
            </a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <details className="vc-mobile-menu">
            <summary aria-label="Abrir navegação">
              <Menu aria-hidden="true" />
              <span className="sr-only">Menu</span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <nav aria-label="Navegação móvel">
              <a href="#como-funciona" onClick={closeMobileMenu}>
                Como funciona
              </a>
              <a href="#recursos" onClick={closeMobileMenu}>
                Recursos
              </a>
              <a href="#planos" onClick={scrollToPlans}>
                Planos e preços
              </a>
              <a href="#faq" onClick={closeMobileMenu}>
                Dúvidas frequentes
              </a>
            </nav>
          </details>
          <a href="#planos" className="vc-button vc-button-small" onClick={scrollToPlans}>
            Planos <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>
      <section id="inicio" className="vc-hero vc-container">
        <div className="vc-hero-copy">
          <p className="vc-eyebrow">
            <span className="vc-dot" /> SUA LOJA DIGITAL, DISPONÍVEL PARA SEUS CLIENTES
          </p>
          <h1>
            Sua loja apresenta. Seu cliente escolhe. <em>O checkout finaliza.</em>
          </h1>
          <p className="vc-description">
            Organize produtos em uma loja digital profissional. Com pagamentos configurados, seu
            cliente conclui o pedido na própria vitrine; você acompanha pelo painel e recebe avisos
            no celular, sem depender de uma conversa individual para cada compra.
          </p>
          <div className="vc-cta-row">
            <a href="#planos" className="vc-button" onClick={scrollToPlans}>
              VER PLANOS E ESCOLHER MEU ACESSO <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#demonstracao" className="vc-button vc-button-outline">
              VER COMO FUNCIONA <ChevronRight aria-hidden="true" />
            </a>
          </div>
          <div className="vc-hero-notes">
            <span>
              <Check aria-hidden="true" /> Sem mensalidade
            </span>
            <span>
              <Check aria-hidden="true" /> Checkout com meios configuráveis
            </span>
            <span>
              <Check aria-hidden="true" /> Pix e QR Code quando habilitados
            </span>
            <span>
              <Check aria-hidden="true" /> Pedidos no painel e avisos no celular
            </span>
          </div>
        </div>
        <div className="vc-hero-visual vc-hero-screens">
          <div className="vc-hero-screen vc-hero-screen-catalog">
            <span className="vc-screen-label">CATÁLOGO DA VITRINE</span>
            <Phone
              src={catalog.url}
              alt="Captura real do catálogo público da Vitrine Criativa"
              priority
            />
          </div>
          <div className="vc-hero-screen vc-hero-screen-panel">
            <span className="vc-screen-label">PAINEL ADMINISTRATIVO</span>
            <Phone
              src={dashboard.url}
              alt="Captura real do painel administrativo da Vitrine Criativa"
            />
          </div>
          <p className="vc-hero-screens-note">Telas reais da Vitrine Criativa</p>
        </div>
      </section>
      <div className="vc-trust-strip">
        <div className="vc-container vc-proof-stats">
          <div className="vc-proof-stat">
            <strong>
              <CountUp target={1000} />
              <span className="vc-proof-plus">+</span>
            </strong>
            <span>vitrines criadas</span>
          </div>
          <span className="vc-proof-divider" aria-hidden="true" />
          <div className="vc-proof-stat">
            <strong>
              <CountUp target={5000} />
              <span className="vc-proof-plus">+</span>
            </strong>
            <span>produtos cadastrados</span>
          </div>
          <span className="vc-proof-divider" aria-hidden="true" />
          <p className="vc-proof-since">
            <Heart aria-hidden="true" />
            <span>
              Vitrine Criativa desde <strong>20 de agosto de 2026</strong>
            </span>
          </p>
        </div>
      </div>
      <section id="vitrines" className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="UMA ROTINA QUE VOCÊ CONHECE?"
            title="Quantas vezes você precisou parar tudo para responder uma pergunta que sua loja poderia esclarecer?"
          />
          <div className="vc-problem-grid">
            {[
              "A cliente pergunta o preço.",
              "Você procura a foto certa do produto.",
              "Envia o catálogo pelo WhatsApp.",
              "Chegam novas perguntas sobre opções e detalhes.",
              "Você interrompe o que estava fazendo para responder.",
              "A cliente demora para decidir ou deixa a conversa para depois.",
            ].map((text, i) => (
              <div className="vc-problem" key={text}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="vc-problem-footer">
            Enquanto você responde uma conversa, sua loja poderia estar apresentando seus produtos
            para outras pessoas.
          </p>
        </div>
      </section>
      <section id="demonstracao" className="vc-section vc-container">
        <SectionTitle
          eyebrow="UMA COMPRA COM MENOS ETAPAS"
          title="Imagine sua cliente fazendo tudo isso sem precisar esperar sua resposta."
          text="Sua loja apresenta. Sua cliente escolhe. Com o checkout configurado, ela finaliza a compra — e você acompanha o pedido."
        />
        <div className="vc-journey-grid">
          {[
            [
              "Acessa seu link",
              "A vitrine pode ser aberta a qualquer hora, pelo celular ou computador.",
            ],
            ["Encontra os produtos", "Navega pelo catálogo organizado em categorias."],
            ["Confere os detalhes", "Vê fotos, descrições e preços no mesmo lugar."],
            ["Escolhe o que deseja", "Consulta as opções disponíveis na sua loja."],
            [
              "Vai ao checkout",
              "Avança para o pagamento quando o checkout e as integrações estiverem habilitados.",
            ],
            ["Você acompanha", "Consulta o pedido no painel e recebe notificações no celular."],
          ].map(([title, text], i) => (
            <article className="vc-journey-step" key={title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="vc-solution-demo">
          <figure className="vc-solution-video">
            <video
              src={demonstration.url}
              poster={catalog.url}
              width={478}
              height={850}
              controls
              preload="none"
              playsInline
              aria-label="Demonstração real do catálogo e da experiência de compra da Vitrine Criativa"
            />
            <figcaption>Demonstração real da Vitrine Criativa</figcaption>
          </figure>
          <div className="vc-solution-copy">
            <span className="vc-eyebrow">CHECKOUT CONFIGURÁVEL</span>
            <h3>Você não precisa estar disponível a cada minuto para sua loja estar acessível.</h3>
            <p>
              Quando as opções de pagamento estão habilitadas, a compra pode seguir pelo checkout. E
              se a cliente preferir conversar, o WhatsApp continua sendo uma opção.
            </p>
            <ul className="vc-checks">
              <li>
                <Check aria-hidden="true" /> Pix e QR Code conforme configuração
              </li>
              <li>
                <Check aria-hidden="true" /> Integração com Mercado Pago
              </li>
              <li>
                <Check aria-hidden="true" /> Pedidos consultáveis no painel
              </li>
            </ul>
            <a href="#planos" className="vc-text-link" onClick={scrollToPlans}>
              Ver planos e recursos <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section className="vc-section vc-container">
        <SectionTitle
          eyebrow="UMA NOVA FORMA DE APRESENTAR SEU TRABALHO"
          title="Antes e depois da Vitrine Criativa."
        />
        <div className="vc-compare-grid">
          <article className="vc-compare">
            <span className="vc-eyebrow">ANTES</span>
            <h3>Informações espalhadas pela rotina.</h3>
            <ul>
              {[
                "Fotos espalhadas na galeria",
                "Preços enviados manualmente",
                "Produtos apresentados em várias conversas",
                "Informações desorganizadas",
                "Clientes aguardando respostas",
                "Pedidos difíceis de acompanhar",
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
            <h3>Uma loja organizada para apresentar seu trabalho.</h3>
            <ul>
              {[
                "Produtos, fotos e preços no catálogo",
                "Um link para compartilhar sua loja",
                "Identidade visual personalizada",
                "Categorias para facilitar a navegação",
                "Checkout quando configurado",
                "Pedidos consultáveis pelo painel",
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
            eyebrow="DO CADASTRO À DIVULGAÇÃO"
            title="Sua loja pronta para ser apresentada ao mundo em poucos passos."
            text="Sem programação: você configura a vitrine com as ferramentas da plataforma e prepara sua loja para compartilhar."
          />
          <div className="vc-step-grid">
            {[
              [
                "Crie seu acesso",
                "Escolha o plano e siga as instruções exibidas no checkout correspondente.",
              ],
              ["Cadastre produtos", "Adicione fotos, nomes, descrições, preços e categorias."],
              ["Personalize", "Configure logotipo, capa e cores da sua marca."],
              [
                "Configure opções",
                "Ative os recursos de pagamento e entrega disponíveis para sua loja.",
              ],
              [
                "Compartilhe seu link",
                "Leve sua loja às redes sociais, conversas, cartões e embalagens.",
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
            <a href="#planos" className="vc-button" onClick={scrollToPlans}>
              QUERO COMEÇAR AGORA <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section id="recursos" className="vc-section vc-container">
        <SectionTitle
          eyebrow="RECURSOS QUE RESOLVEM TAREFAS REAIS"
          title="Cada parte da loja ajuda você e o cliente a avançar."
          text="Veja como apresentar produtos, configurar o checkout e acompanhar pedidos com ferramentas da própria plataforma."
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
          Pagamentos, entregas e conversão de preços dependem das integrações habilitadas e
          configuradas em cada loja.
        </p>
        <div className="vc-centered">
          <a href="#planos" className="vc-button" onClick={scrollToPlans}>
            VER PLANOS E ESCOLHER MEU ACESSO <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section id="nichos" className="vc-section vc-tinted">
        <div className="vc-container">
          <SectionTitle
            eyebrow="FEITA PARA DIFERENTES TIPOS DE NEGÓCIO"
            title="Uma vitrine profissional para quem transforma ideias em produtos."
            text="Veja exemplos visuais de vitrines com banner, categorias e fotografias de produtos. As composições são ilustrativas e não representam lojas ou clientes reais."
          />
          <div className="vc-storefront-grid">
            {storefrontExamples.map((store) => (
              <article className="vc-storefront-card" key={store.type}>
                <div className="vc-storefront-screen">
                  <header className="vc-storefront-header">
                    <span className="vc-storefront-mark" aria-hidden="true">
                      VC
                    </span>
                    <span>
                      <small>SUA LOJA</small>
                      <strong>{store.type}</strong>
                    </span>
                    <ShoppingBag aria-hidden="true" />
                  </header>
                  <div className="vc-storefront-banner">
                    <span>BANNER DA LOJA</span>
                    <strong>Uma vitrine com a sua identidade</strong>
                  </div>
                  <div className="vc-storefront-tabs" aria-label={`Categorias de ${store.type}`}>
                    <span className="vc-storefront-tab-active">Todos</span>
                    {store.tabs.map((tab) => (
                      <span key={tab}>{tab}</span>
                    ))}
                  </div>
                  <img
                    className="vc-storefront-image"
                    src={store.image}
                    alt={store.alt}
                    width={912}
                    height={1152}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="vc-storefront-photo-caption">
                    <span>FOTOS DOS PRODUTOS</span>
                    <strong>{store.type}</strong>
                  </div>
                </div>
                <span className="vc-store-category">{store.type}</span>
              </article>
            ))}
          </div>
          <p className="vc-category-list-title">
            Exemplos de segmentos que podem montar sua vitrine:
          </p>
          <div className="vc-niche-list" aria-label="Exemplos de negócios atendidos">
            {storeCategories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
          <div className="vc-real-storefront">
            <div className="vc-real-storefront-copy">
              <p className="vc-eyebrow">VITRINE REAL</p>
              <h3>Banner, categorias e fotos de produtos em uma loja publicada.</h3>
              <p>
                Captura real do catálogo público da Meell Criativa, usada como referência visual
                para apresentar os exemplos de vitrine.
              </p>
            </div>
            <div className="vc-real-storefront-phone">
              <Phone
                src={catalog.url}
                alt="Captura real da vitrine Meell Criativa com banner, categorias e fotografias dos produtos"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="vc-section vc-container">
        <SectionTitle
          eyebrow="RELATOS E VITRINES DE CLIENTES"
          title="Veja experiências reais de quem usa."
          text="Os vídeos a seguir mostram relatos e vitrines de clientes; não são avaliações ou resultados prometidos."
        />
        <div className="vc-video-grid">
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
      <section id="planos" className="vc-section vc-tinted" tabIndex={-1}>
        <div className="vc-container">
          <SectionTitle
            eyebrow="ESCOLHA SEU PRÓXIMO PASSO"
            title="Anual ou Vitalício: escolha como quer manter sua loja."
            text={`Anual: ${formatPrice(annualPlan.priceInCents)} por 12 meses. Vitalício: ${formatPrice(lifetimePlan.priceInCents)} em pagamento único, para sempre.`}
          />
          <div className="vc-plan-comparison-wrap">
            <table className="vc-plan-comparison">
              <caption>Compare os recursos dos planos Anual e Vitalício</caption>
              <thead>
                <tr>
                  <th scope="col">Recursos</th>
                  <th scope="col">
                    Plano Anual
                    <strong>{formatPrice(annualPlan.priceInCents)} / 12 meses</strong>
                  </th>
                  <th scope="col">
                    Plano Vitalício
                    <strong>{formatPrice(lifetimePlan.priceInCents)} / pagamento único</strong>
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>
                      {row.annual === true ? (
                        <span className="vc-comparison-included">Incluído</span>
                      ) : row.annual === false ? (
                        <span className="vc-comparison-not-included">—</span>
                      ) : (
                        row.annual
                      )}
                    </td>
                    <td>
                      {row.lifetime === true ? (
                        <span className="vc-comparison-included">Incluído</span>
                      ) : (
                        row.lifetime
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="vc-plan-comparison-hint">
            No celular, deslize a tabela para comparar todos os recursos.
          </p>
          <div ref={plansRef} className="vc-plan-grid">
            {PLANS.map((plan) => (
              <article
                className={`vc-plan ${plan.lifetime ? "vc-plan-highlight" : ""}`}
                key={plan.name}
              >
                <span className="vc-eyebrow">PLANO {plan.name.toUpperCase()}</span>
                <h3>
                  {plan.lifetime ? "Sua vitrine, para ficar." : "Um ano de novas possibilidades."}
                </h3>
                <p>{plan.description}</p>
                <div className="vc-plan-price">
                  <span>R$</span>
                  {formatPrice(plan.priceInCents).replace("R$", "").trim()}
                  <small>{plan.lifetime ? "pagamento único · para sempre" : "por 12 meses"}</small>
                </div>
                <ul className="vc-checks">
                  {[
                    plan.lifetime ? "Acesso vitalício, sem renovação" : "Acesso durante 12 meses",
                    ...SHARED_PLAN_FEATURES,
                  ].map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
                {plan.lifetime && (
                  <div className="vc-plan-extras">
                    <h4>
                      Por apenas{" "}
                      {formatPrice(lifetimePlan.priceInCents - annualPlan.priceInCents).replace(
                        ",00",
                        "",
                      )}{" "}
                      a mais que o Anual:
                    </h4>
                    <ul className="vc-checks">
                      {LIFETIME_PLAN_FEATURES.map((feature) => (
                        <li key={feature}>
                          <Check aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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
                <Action
                  url={plan.url}
                  className="vc-button"
                  label={plan.button}
                  onClick={() => trackInitiateCheckout(plan)}
                >
                  {plan.button}
                  <ArrowUpRight />
                </Action>
                <p className="vc-plan-checkout-note">
                  {plan.lifetime
                    ? "Checkout online por Pix. O acesso é enviado por e-mail após a confirmação do pagamento."
                    : "A página do checkout orienta finalizar o pedido pelo WhatsApp. A entrega informada é por e-mail após a confirmação."}
                </p>
              </article>
            ))}
          </div>
          <p className="vc-plan-price-disclaimer">
            O Anual custa R$ 49,90 por 12 meses. O Vitalício custa R$ 69,90, pagamento único e sem
            renovação: R$ 20 a mais pela permanência e pelos benefícios listados.
          </p>
          <p className="vc-plans-disclaimer">
            Os dois links abrem a página do checkout. Hoje, o Anual orienta finalizar o pedido pelo
            WhatsApp e o Vitalício oferece Pix online. Nenhum clique nesta página é registrado como
            compra.
          </p>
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
            Seu negócio merece mais do que um catálogo.
            <br />
            <em>Uma loja à altura do seu trabalho.</em>
          </h2>
          <p>
            Organize seus produtos, valorize sua marca e permita que seus clientes encontrem,
            escolham e comprem com mais praticidade. Com checkout configurado, a finalização pode
            acontecer diretamente pela loja.
          </p>
          <p className="vc-final-reassurance">
            No Vitalício, pagamento único e sem renovação. Sua marca e seus produtos, disponíveis
            para seus clientes a qualquer hora.
          </p>
          <div className="vc-cta-row">
            {PLANS.map((plan) => (
              <Action
                key={plan.name}
                url={plan.url}
                className={`vc-button ${plan.lifetime ? "" : "vc-button-outline"}`}
                onClick={() => trackInitiateCheckout(plan)}
                label={
                  plan.lifetime
                    ? `Quero o Plano Vitalício — ${formatPrice(plan.priceInCents)}`
                    : `Quero minha Vitrine agora — ${formatPrice(plan.priceInCents)} por ano`
                }
              >
                {plan.lifetime
                  ? `ESCOLHER VITALÍCIO — ${formatPrice(plan.priceInCents)}`
                  : `QUERO MINHA VITRINE AGORA — ${formatPrice(plan.priceInCents)}/ANO`}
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
            <a href="#planos" onClick={scrollToPlans}>
              Planos e preços
            </a>
            {isConfiguredUrl(WHATSAPP_URL) ? (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={preserveCampaignOnClick}
              >
                Contato pelo WhatsApp
              </a>
            ) : (
              <span aria-disabled="true">Contato pelo WhatsApp — indisponível</span>
            )}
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
            {isConfiguredUrl(DATA_DELETION_URL) ? (
              <a href={DATA_DELETION_URL}>Exclusão de dados</a>
            ) : (
              <span aria-disabled="true">Exclusão de dados — indisponível</span>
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
      <BackToTopButton />
    </main>
  );
}
