export type FaqItem = {
  question: string;
  answer: string;
  bullets?: readonly {
    label: string;
    text: string;
  }[];
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "O Vitrine Criativa tem cálculo de frete?",
    answer:
      "Sim! Ele é integrado ao Melhor Envio. Seu cliente pode calcular o valor do frete diretamente na sua loja e você pode gerar a etiqueta de envio para imprimir e despachar o pedido.",
  },
  {
    question: "Ele é integrado ao catálogo do WhatsApp?",
    answer:
      "Sim! O Vitrine Criativa permite sincronizar seu catálogo com o catálogo do WhatsApp. Assim, você não precisa cadastrar seus produtos duas vezes, facilitando muito sua rotina e economizando tempo.",
  },
  {
    question: "Como o cliente realiza a compra?",
    answer: "Você tem duas opções de venda:",
    bullets: [
      {
        label: "Compra pelo WhatsApp",
        text: "o cliente adiciona os produtos ao carrinho e envia o pedido com os dados diretamente para seu WhatsApp. Vocês finalizam o atendimento por lá.",
      },
      {
        label: "Compra diretamente pela loja",
        text: "o cliente adiciona os produtos ao carrinho e realiza o pagamento diretamente pelo catálogo, de forma prática e rápida.",
      },
    ],
  },
  {
    question: "Como funciona a entrega dos produtos digitais?",
    answer:
      "É muito simples! Você cadastra seus produtos digitais na plataforma, informando o link ou a pasta do conteúdo. Após a confirmação do pagamento, o cliente recebe automaticamente um e-mail com acesso ao produto adquirido.",
  },
  {
    question: "Posso vincular meu Pix para receber os pagamentos?",
    answer:
      "Sim! Você pode configurar seu próprio Pix e também integrar sua conta do Mercado Pago para receber os pagamentos dos seus clientes.",
  },
];
