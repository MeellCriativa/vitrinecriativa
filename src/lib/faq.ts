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
      "É uma plataforma para criar uma loja digital personalizada, organizar produtos e compartilhar um endereço próprio. Com o checkout configurado, o cliente pode concluir o pedido pela loja, sem depender de uma conversa para cada compra.",
  },
  {
    question: "Preciso saber programar?",
    answer:
      "Não. Você configura a loja e cadastra os produtos pelas ferramentas da plataforma, sem desenvolver um site.",
  },
  {
    question: "Como meus clientes compram na minha loja?",
    answer:
      "Eles acessam o link, encontram e escolhem produtos e seguem para o checkout. As formas de pagamento e a conclusão online dependem das integrações habilitadas na loja. O WhatsApp permanece como canal opcional de contato.",
  },
  {
    question: "Quais pagamentos posso oferecer aos meus clientes?",
    answer:
      "A loja pode usar Pix, QR Code e integrações como Mercado Pago, conforme os meios habilitados e configurados pelo lojista. A disponibilidade final é apresentada no checkout da própria loja.",
  },
  {
    question: "Como acompanho os pedidos?",
    answer:
      "Os pedidos ficam disponíveis no painel administrativo. A plataforma também oferece notificações de novas vendas no celular.",
  },
  {
    question: "Posso compartilhar a loja pelo WhatsApp?",
    answer:
      "Sim. Você pode compartilhar o link da loja e, conforme os recursos habilitados, usar o link direto ou integrar o catálogo do WhatsApp. O cliente também pode concluir pelo checkout quando configurado.",
  },
  {
    question: "Posso cadastrar produtos e personalizar a loja?",
    answer:
      "Sim. Cadastre produtos com fotos, nomes, descrições, preços e categorias. Também é possível personalizar logotipo, capa e cores.",
  },
  {
    question: "Como funcionam frete e Melhor Envio?",
    answer:
      "Quando a entrega e a integração estiverem habilitadas, o checkout pode calcular o frete pelo CEP. O Melhor Envio oferece recursos de cotação e etiquetas conforme a configuração da loja.",
  },
  {
    question: "Como são entregues os produtos digitais?",
    answer:
      "A entrega depende da configuração do produto. Para o acesso vitalício à Vitrine Criativa, o link de acesso é enviado por e-mail após a confirmação do pagamento. Para produtos digitais de uma loja, confira as instruções exibidas pelo lojista.",
  },
  {
    question: "Quais são as formas de pagamento do plano Vitalício?",
    answer:
      "O botão de compra abre o checkout do plano Vitalício. Confira as formas de pagamento disponíveis na página do checkout.",
  },
  {
    question: "Como recebo o acesso depois de comprar?",
    answer:
      "O acesso é enviado por e-mail após a confirmação do pagamento. Se precisar de ajuda, entre em contato pelo WhatsApp da Meell Criativa.",
  },
  {
    question: "Quanto custa o plano Vitalício?",
    answer:
      "O plano Vitalício custa R$ 49,90 em pagamento único, com acesso para sempre, sem mensalidade e sem renovação.",
  },
  {
    question: "O plano Vitalício tem checkout online?",
    answer:
      "Sim. O botão abre o checkout do acesso vitalício à Vitrine Criativa. A oferta é de R$ 49,90 em pagamento único. Após a confirmação, o acesso é enviado por e-mail.",
  },
  {
    question: "Existe mensalidade ou renovação?",
    answer:
      "Não. O plano Vitalício é pagamento único de R$ 49,90, sem mensalidade e sem renovação.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "O plano Vitalício inclui suporte 24 horas pelo WhatsApp da Meell Criativa. O canal de contato é o mesmo informado no rodapé.",
  },
  {
    question: "Posso consultar os Termos e a Política de Privacidade?",
    answer:
      "Sim. Os links oficiais para os Termos de Serviço, a Política de Privacidade e a página de exclusão de dados estão no rodapé.",
  },
];
