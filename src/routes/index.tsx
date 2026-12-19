import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag, Heart, Pause, Play } from "lucide-react";
import { useEffect, useState, type ReactNode, type RefObject, type SyntheticEvent } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQ_ITEMS } from "@/lib/faq";
import { useViewContentOnce } from "@/hooks/use-view-content-once";
import {
  OFFER,
  PAYMENT_URL,
  TITLE_TYPING_INTERVAL_MS,
  WHATSAPP_PURCHASE_URL,
  WHATSAPP_URL,
  isConfiguredUrl,
} from "@/lib/sales-config";
import mascot from "@/assets/mascote-natal.webp.asset.json";
import customerVideos from "@/assets/videos-clientes.asset.json";
import presentation from "@/assets/apresentacao.png.asset.json";
import benefits from "@/assets/beneficios.png.asset.json";
import saleNotification from "@/assets/nova-venda.jpg.asset.json";
import demonstration from "@/assets/demonstracao.mp4.asset.json";
import offer from "@/assets/oferta.png.asset.json";

const title = "Vitrine Criativa — Seu Programa de Catálogo Completo";
const description =
  "Conheça o Vitrine Criativa, seu programa completo para criar e personalizar seu catálogo digital.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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

const price = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
  OFFER.priceInCents / 100,
);

/**
 * Bloco de preço reutilizável: banner da oferta, valor e botão de compra.
 * O banner também é um link direto para o checkout quando a URL está configurada.
 */
function PriceSection({
  id,
  heading,
  imageRef,
  className,
  children,
}: {
  id?: string;
  heading: string;
  imageRef?: RefObject<HTMLImageElement | null>;
  className?: string;
  children?: ReactNode;
}) {
  const banner = (
    <img
      ref={imageRef}
      src={offer.url}
      width={1078}
      height={1426}
      alt="Tenha um catálogo completo por R$ 49,90 vitalício — Meell Criativa"
      loading="lazy"
      className="sales-media sales-offer shadow-card"
    />
  );

  return (
    <section
      id={id}
      className={`sales-section sales-price-section text-center${className ? ` ${className}` : ""}`}
    >
      <div className="mx-auto max-w-2xl">
        {isConfiguredUrl(PAYMENT_URL) ? (
          <a
            href={PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="offer-banner-link"
            aria-label="Ir direto para a compra do Vitrine Criativa"
            title="Comprar agora"
          >
            {banner}
          </a>
        ) : (
          banner
        )}
      </div>
      <div className="mx-auto mt-10 max-w-xl">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{heading}</h2>
        <p className="sales-price mt-4 font-display text-5xl font-extrabold">{price}</p>
        <p className="mt-2 text-lg font-bold text-primary">VITALÍCIO</p>
        <p className="mt-3 text-muted-foreground">Pagamento único, sem mensalidade.</p>
        <div className="mt-7">
          <Action
            url={PAYMENT_URL}
            className="sales-purchase btn-shine btn-glow text-primary-foreground"
            label="Comprar Vitrine Criativa"
          >
            <ShoppingBag className="h-5 w-5" />
            QUERO COMPRAR AGORA
          </Action>
        </div>
        {children}
      </div>
    </section>
  );
}

function TypewriterText({ text, delay }: { text: string; delay: number }) {
  let characterIndex = 0;
  return (
    <span className="typewriter-text">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((word, wordIndex) => (
          <span className="typewriter-word" key={wordIndex}>
            {Array.from(word).map((character) => {
              const index = characterIndex++;
              return (
                <span
                  className="typewriter-character"
                  key={index}
                  style={{ animationDelay: `${delay + index * 0.055}s` }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Retypes the hero title on a loop: the whole typewriter group is remounted so
 * the CSS delays replay from the first character.
 */
function useTypewriterCycle(intervalMs: number) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => setCycle((current) => current + 1), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return cycle;
}

function pauseOtherAudibleVideos(event: SyntheticEvent<HTMLElement>) {
  const playing = event.target;
  if (!(playing instanceof HTMLVideoElement) || playing.paused || playing.muted || !playing.volume)
    return;

  for (const video of event.currentTarget.querySelectorAll("video")) {
    if (video !== playing && !video.paused && !video.muted && video.volume > 0) video.pause();
  }
}

function Index() {
  const [purchaseMotionPaused, setPurchaseMotionPaused] = useState(false);
  const typewriterCycle = useTypewriterCycle(TITLE_TYPING_INTERVAL_MS);
  const previewOfferRef = useViewContentOnce<HTMLImageElement>();
  const offerRef = useViewContentOnce<HTMLImageElement>();

  return (
    <main
      className="sales-page overflow-x-clip bg-background text-center"
      onPlayCapture={pauseOtherAudibleVideos}
      onVolumeChangeCapture={pauseOtherAudibleVideos}
    >
      <nav className="sales-top-action" aria-label="Compra no topo" data-paused={purchaseMotionPaused}>
        <Action
          url={PAYMENT_URL}
          className="sales-top-purchase glass shadow-soft text-primary hover:bg-background/80"
          label="Comprar Vitrine"
        >
          <span className="sales-purchase-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span className="sales-purchase-loop" key={copy}>
                {[0, 1, 2, 3].map((item) => (
                  <span className="sales-purchase-message" key={item}>
                    <ShoppingBag /> Comprar agora · Vitrine Criativa <span>✦</span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </Action>
        <button
          type="button"
          className="sales-motion-toggle glass text-primary"
          aria-label={purchaseMotionPaused ? "Retomar animação do botão" : "Pausar animação do botão"}
          onClick={() => setPurchaseMotionPaused((paused) => !paused)}
        >
          {purchaseMotionPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </nav>
      <header className="sales-intro animate-fade-up">
        <div key={typewriterCycle}>
          <p className="mb-4 text-sm font-bold text-primary">
            <TypewriterText text="por Meell Criativa" delay={0.3} />{" "}
            <Heart className="inline h-4 w-4 fill-current text-pink-deep" aria-hidden="true" />
          </p>
          <h1 className="font-display font-extrabold text-primary">
            <TypewriterText text="Vitrine Criativa" delay={1.4} />
          </h1>
          <p className="mt-4 text-lg font-semibold sm:text-xl">
            <TypewriterText text="Seu programa de catálogo completo!" delay={2.5} />
          </p>
        </div>
        <div className="sales-mascot-wrap">
          <div className="sales-mascot-glow" aria-hidden="true" />
          <img
            src={mascot.url}
            width={1070}
            height={1470}
            alt="Mascote da Meell Criativa com cabelo rosa, blusa rosa e toquinha de Papai Noel"
            className="sales-mascot"
            fetchPriority="high"
          />
        </div>
      </header>

      <section className="sales-section" aria-labelledby="clientes-title">
        <h2
          id="clientes-title"
          className="font-display text-3xl font-extrabold text-primary sm:text-4xl"
        >
          Cada vitrine, uma história
        </h2>
        <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
          {customerVideos.map((video) => (
            <figure
              key={video.url}
              className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-card"
            >
              <video
                src={video.url}
                poster={video.poster}
                width={478}
                height={850}
                controls
                autoPlay
                muted
                playsInline
                preload="metadata"
                aria-label={video.title}
                className="block h-auto w-full"
              />
              <figcaption className="px-5 py-5">
                <h3 className="font-display text-xl font-bold">{video.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {video.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <PriceSection
        id="comprar"
        heading="GARANTA SEU ACESSO VITALÍCIO"
        imageRef={previewOfferRef}
        className="bg-secondary/40"
      />

      <section
        className="sales-section bg-secondary/40"
        aria-label="Apresentação do Vitrine Criativa"
      >
        <div className="mx-auto max-w-2xl">
          <img
            src={presentation.url}
            width={1123}
            height={1401}
            alt="A mascote apresenta o programa de catálogo Vitrine Criativa a uma empreendedora"
            loading="lazy"
            className="sales-media shadow-card"
          />
        </div>
      </section>

      <section className="sales-section" aria-label="Benefícios do programa">
        <div className="mx-auto max-w-2xl">
          <img
            src={benefits.url}
            width={902}
            height={1601}
            alt="Benefícios do Vitrine Criativa: produtos e fotos ilimitados, categorias, pedidos pelo WhatsApp, Pix, frete e personalização"
            loading="lazy"
            className="sales-media shadow-card"
          />
        </div>
      </section>

      <figure className="sales-section mx-auto max-w-2xl">
        <figcaption className="mx-auto mb-6 max-w-xl space-y-4 leading-relaxed">
          <h2 className="text-center font-display text-2xl font-extrabold text-primary sm:text-3xl">
            🔔 NOVA VENDA! Você fica sabendo na hora! 💖
          </h2>
          <p>
            Com o <strong>Vitrine Criativa</strong>, cada nova venda gera uma notificação para você
            acompanhar seus pedidos em tempo real!
          </p>
          <p>
            Assim que um cliente realizar uma compra, você recebe um aviso no seu celular, sabendo
            quem comprou e podendo acessar sua loja para conferir os detalhes do pedido.
          </p>
          <p>✨ Não precisa ficar entrando no site toda hora para verificar se vendeu!</p>
          <p>
            <strong>
              Mais praticidade, agilidade e tranquilidade para acompanhar suas vendas de onde
              estiver.
            </strong>{" "}
            🛍️💗
          </p>
          <p>
            <strong>Vitrine Criativa — sua loja sempre pertinho de você!</strong>
          </p>
        </figcaption>
        <img
          src={saleNotification.url}
          width={saleNotification.width}
          height={saleNotification.height}
          alt="A mascote da Vitrine Criativa aponta para um celular com duas notificações de novos pedidos."
          loading="lazy"
          className="sales-media mx-auto max-w-md shadow-card"
        />
      </figure>

      <section className="sales-section bg-secondary/40 text-center">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
          Conheça o Vitrine Criativa!
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Veja como funciona o programa e descubra tudo o que você pode fazer com ele.
        </p>
        <video
          src={demonstration.url}
          controls
          autoPlay
          loop
          playsInline
          preload="auto"
          className="sales-video"
          aria-label="Vídeo demonstrativo do Vitrine Criativa"
        />
      </section>

      <section id="faq" className="sales-section" aria-labelledby="faq-title">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <h2 id="faq-title" className="font-display text-3xl font-extrabold sm:text-4xl">
              AINDA TEM DÚVIDAS?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Confira as respostas para conhecer melhor o Vitrine Criativa e descobrir como ele pode
              facilitar seu trabalho!
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`faq-${index}`}
                className="overflow-hidden rounded-2xl border border-border/70 bg-card/85 shadow-card"
              >
                <AccordionTrigger className="faq-trigger relative justify-center px-12 py-4 text-center font-display text-base font-bold text-foreground transition-colors hover:bg-secondary/60 hover:no-underline data-[state=open]:text-primary sm:text-lg [&>svg]:absolute [&>svg]:right-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  <p>{item.answer}</p>
                  {item.bullets ? (
                    <ul className="mt-3 list-inside list-disc space-y-2 marker:text-primary">
                      {item.bullets.map((bullet) => (
                        <li key={bullet.label}>
                          <strong className="font-bold text-foreground">{bullet.label}:</strong>{" "}
                          {bullet.text}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <PriceSection id="oferta" heading="TENHA SEU CATÁLOGO COMPLETO!" imageRef={offerRef}>
        <section className="mt-10 border-t border-border pt-8" aria-labelledby="cadastro-title">
          <h3 id="cadastro-title" className="font-display text-2xl font-extrabold">
            COMPROU? AGORA É SÓ FINALIZAR SEU CADASTRO!
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Depois que efetuar a compra, entre em contato com a gente pelo WhatsApp e envie o
            comprovante de pagamento para criarmos o seu cadastro e liberarmos seu acesso ao Vitrine
            Criativa.
          </p>
          <div className="mt-6">
            <Action
              url={WHATSAPP_PURCHASE_URL}
              className="btn-glow btn-glow-contact btn-shine h-auto min-h-12 whitespace-normal rounded-full bg-contact px-6 py-3 text-center text-sm font-bold leading-snug text-contact-foreground hover:bg-accent hover:text-accent-foreground sm:text-base"
              label="Efetuei a compra, quero criar meu cadastro pelo WhatsApp"
            >
              <WhatsAppIcon />
              Efetuei a compra, quero criar meu cadastro!
            </Action>
          </div>
        </section>
      </PriceSection>

      <footer className="border-t border-border px-5 py-9 text-center text-sm font-semibold">
        Vitrine Criativa — por Meell Criativa
      </footer>
      <nav className="sales-actions" aria-label="Compra e atendimento">
        <Action
          url={PAYMENT_URL}
          className="sales-purchase btn-shine btn-glow text-primary-foreground"
          label="Comprar Vitrine Criativa"
        >
          <ShoppingBag />
          QUERO COMPRAR AGORA
        </Action>
        <Action
          url={WHATSAPP_URL}
          className="sales-contact"
          label="Conversar com a Meell Criativa pelo WhatsApp"
        >
          <WhatsAppIcon />
        </Action>
      </nav>
    </main>
  );
}
