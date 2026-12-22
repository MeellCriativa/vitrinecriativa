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
    question: "O que é a Vitrine Criativa?",
    answer:
      "É uma plataforma para criar uma vitrine digital, organizar seus produtos, personalizar sua loja e compartilhar um único link com seus clientes.",
  },
  {
    question: "Preciso saber programar para criar minha vitrine?",
    answer:
      "Não. Você configura sua loja e cadastra seus produtos pelas ferramentas da plataforma, sem precisar desenvolver um site.",
  },
  {
    question: "Posso cadastrar meus próprios produtos?",
    answer:
      "Sim. Você pode cadastrar fotos, nomes, descrições e preços dos seus produtos e organizar o catálogo.",
  },
  {
    question: "Posso personalizar as cores e o logotipo da minha loja?",
    answer:
      "Sim. As configurações da loja permitem personalizar o logotipo e as cores para combinar com a sua marca.",
  },
  {
    question: "Como meus clientes acessam minha vitrine?",
    answer:
      "Você compartilha o link da sua loja. Seus clientes acessam esse endereço para conhecer os produtos do catálogo.",
  },
  {
    question: "Posso compartilhar minha loja pelo WhatsApp?",
    answer:
      "Sim. Compartilhe o link da sua vitrine nas conversas, redes sociais e outros canais que você utiliza.",
  },
  {
    question: "Consigo acompanhar os pedidos?",
    answer:
      "Sim. O painel reúne os pedidos recebidos para você consultar os detalhes e acompanhar sua organização.",
  },
  {
    question: "A plataforma possui controle de estoque?",
    answer:
      "O recurso de estoque faz parte das ferramentas apresentadas para a Vitrine Criativa. Consulte com a equipe as condições e os recursos disponíveis no plano contratado.",
  },
  {
    question: "Qual a diferença entre o plano anual e o vitalício?",
    answer:
      "O plano anual custa R$ 49,90 e oferece acesso durante 1 ano. O plano vitalício custa R$ 69,90 e oferece acesso vitalício, conforme as condições do plano.",
  },
  {
    question: "Como funciona a aquisição do acesso?",
    answer:
      "Escolha o plano e conclua a compra no checkout correspondente. Depois, envie o comprovante pelo WhatsApp para a equipe criar seu cadastro e liberar seu acesso.",
  },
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
