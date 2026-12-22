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
  BarChart3,
  Coins,
  Boxes,
  ChevronRight,
  Heart,
} from "lucide-react";
import { type ReactNode } from "react";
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
  PAYMENT_URL,
  TERMS_URL,
  PRIVACY_URL,
  WHATSAPP_URL,
  isConfiguredUrl,
} from "@/lib/sales-config";
import { useViewContentOnce } from "@/hooks/use-view-content-once";
import mascot from "@/assets/mascote-sorriso.webp.asset.json";
import catalog from "@/assets/tela-catalogo.webp.asset.json";
import dashboard from "@/assets/tela-painel.webp.asset.json";
import products from "@/assets/tela-produtos.webp.asset.json";
import orders from "@/assets/tela-pedidos.webp.asset.json";
import customization from "@/assets/tela-personalizacao.webp.asset.json";
import payments from "@/assets/tela-pagamentos.webp.asset.json";
import demonstration from "@/assets/demonstracao.mp4.asset.json";
import customerVideos from "@/assets/videos-clientes.asset.json";

const title = "Vitrine Criativa — Sua loja organizada em um só link";
const description =
  "Organize seus produtos, personalize sua vitrine e compartilhe sua loja. Plano anual por R$ 49,90 ou acesso vitalício por R$ 69,90. Por Meell Criativa.";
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
      <img
        src={src}
        alt={alt}
        width={478}
        height={850}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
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
            <a href="#como-funciona">Como funciona</a>
            <a href="#recursos">Recursos</a>
            <a href="#planos">Planos</a>
          </nav>
          <a href="#planos" className="vc-button vc-button-small">
            Quero minha vitrine <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>
      <section id="inicio" className="vc-hero vc-container">
        <div className="vc-hero-copy">
          <p className="vc-eyebrow">
            <span className="vc-dot" /> SUA MARCA. SEU ESPAÇO. SUA VITRINE.
          </p>
          <h1>
            Sua loja merece muito mais do que fotos espalhadas pelo <em>WhatsApp.</em>
          </h1>
          <p className="vc-description">
            Crie sua própria vitrine digital, organize seus produtos, receba pedidos e compartilhe
            um único link com seus clientes. Tudo em um só lugar.
          </p>
          <div className="vc-cta-row">
            <a href="#planos" className="vc-button">
              QUERO MINHA VITRINE <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#demonstracao" className="vc-button vc-button-outline">
              VER COMO FUNCIONA <ChevronRight aria-hidden="true" />
            </a>
          </div>
          <div className="vc-hero-notes">
            <span>
              <Check /> Fácil de personalizar
            </span>
            <span>
              <Check /> Sem precisar programar
            </span>
          </div>
          <div className="vc-mascot-note">
            <img
              src={mascot.url}
              alt="Mascotinha da Meell Criativa com sorriso radiante e toquinha de Papai Noel"
              width={1070}
              height={1470}
            />
            <p>
              Seu trabalho já é incrível.
              <br />
              <strong>Agora ele merece uma vitrine à altura.</strong>
            </p>
          </div>
        </div>
        <div className="vc-hero-visual">
          <span className="vc-visual-label">Feita para a sua marca</span>
          <Phone
            src={catalog.url}
            alt="Captura real da vitrine pública da Meell Criativa com produtos organizados"
            priority
          />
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
        </div>
      </section>
      <div className="vc-trust-strip">
        <div className="vc-container">
          <span>
            <Package /> Produtos digitais e físicos
          </span>
          <span>
            <Palette /> Identidade da sua marca
          </span>
          <span>
            <MessageCircle /> Mais perto dos clientes
          </span>
          <span>
            <Heart /> Criada por Meell Criativa
          </span>
        </div>
      </div>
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
          eyebrow="PENSADA PARA A SUA ROTINA"
          title="Tudo o que a Vitrine faz por você."
          text="Conheça as ferramentas em capturas reais da plataforma. Mais organização para você, mais facilidade para quem compra."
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
        <div className="vc-benefit-grid vc-extra-features">
          {[
            {
              icon: Boxes,
              title: "Estoque",
              text: "Mais controle sobre os saldos e as movimentações dos seus produtos.",
            },
            {
              icon: BarChart3,
              title: "Métricas",
              text: "Acompanhe as informações de visitas disponibilizadas pela plataforma.",
            },
            {
              icon: QrCode,
              title: "QR Code",
              text: "Gere gratuitamente o código da sua vitrine para seus materiais impressos.",
            },
          ].map(({ icon: Icon, title: name, text }) => (
            <article className="vc-card" key={name}>
              <Icon />
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="vc-caption">Recursos conforme as condições do plano contratado.</p>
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
            title="Sua vitrine. Seu plano. Seu novo começo."
            text="Preços claros para você escolher a melhor forma de começar."
          />
          <div ref={plansRef} className="vc-plan-grid">
            {PLANS.map((plan) => (
              <article className={`vc-plan ${plan.lifetime ? "vc-plan-best" : ""}`} key={plan.name}>
                {plan.lifetime && <span className="vc-plan-badge">MELHOR ESCOLHA</span>}
                <span className="vc-eyebrow">PLANO {plan.name.toUpperCase()}</span>
                <h3>
                  {plan.lifetime ? "Sua vitrine, para ficar." : "Um ano de novas possibilidades."}
                </h3>
                <p>{plan.description}</p>
                <div className="vc-plan-price">
                  <span>R$</span>
                  {(plan.priceInCents / 100).toFixed(2).replace(".", ",")}
                  <small>{plan.lifetime ? "acesso vitalício" : "por ano"}</small>
                </div>
                <ul className="vc-checks">
                  {[
                    plan.lifetime
                      ? "Acesso vitalício, conforme condições do plano"
                      : "Acesso durante 1 ano",
                    "Cadastro e organização de produtos",
                    "Personalização da loja",
                    "Catálogo digital compartilhável",
                    "Gestão de pedidos",
                    "Recursos disponíveis no plano contratado",
                  ].map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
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
        <div className="vc-container">
          <span className="vc-eyebrow">SEU TRABALHO MERECE SER VISTO</span>
          <h2>
            Sua loja pode ser muito mais organizada.
            <br />
            <em>Comece hoje!</em>
          </h2>
          <p>
            Apresente seus produtos de uma maneira profissional, facilite o acesso dos seus clientes
            e tenha sua própria vitrine digital.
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
      <nav className="vc-floating" aria-label="Compra e atendimento">
        <a href="#planos" className="vc-button">
          Escolher meu plano <ArrowUpRight />
        </a>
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
