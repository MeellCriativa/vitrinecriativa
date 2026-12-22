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
      "É uma plataforma para criar uma loja digital personalizada, organizar seus produtos e compartilhar um endereço próprio com seus clientes.",
  },
  {
    question: "Preciso saber programar?",
    answer:
      "Não. Você configura a loja e cadastra os produtos pelas ferramentas da plataforma, sem precisar desenvolver um site.",
  },
  {
    question: "Como funciona o acesso depois da compra?",
    answer:
      "Depois de concluir a compra do plano, envie o comprovante pelo WhatsApp para a equipe finalizar seu cadastro e liberar o acesso.",
  },
  {
    question: "Como meus clientes fazem um pedido?",
    answer:
      "Eles acessam sua vitrine pelo link, encontram os produtos e escolhem como seguir. Com o checkout e os meios de pagamento configurados, podem concluir a compra diretamente na loja; o WhatsApp continua disponível como canal de contato.",
  },
  {
    question: "Quais formas de pagamento posso oferecer?",
    answer:
      "A plataforma inclui checkout com opções como Pix, QR Code e integração com Mercado Pago. As opções disponíveis para cada cliente dependem das integrações habilitadas e configuradas na loja.",
  },
  {
    question: "Posso receber na minha chave Pix ou conta do Mercado Pago?",
    answer:
      "Sim. O recebimento pode ser configurado para sua chave Pix ou sua conta do Mercado Pago, conforme a integração habilitada na loja.",
  },
  {
    question: "Como acompanho novos pedidos e vendas?",
    answer:
      "Os pedidos ficam organizados no painel administrativo. A plataforma também oferece notificações de novas vendas no celular.",
  },
  {
    question: "Posso usar o WhatsApp?",
    answer:
      "Sim. Você pode compartilhar o link da loja, usar o link direto para WhatsApp e integrar o catálogo do WhatsApp. O atendimento continua sendo uma opção; o checkout pode concluir a compra quando estiver configurado.",
  },
  {
    question: "Posso cadastrar produtos e personalizar a loja?",
    answer:
      "Sim. Cadastre produtos e fotos de banner sem limite, com fotos, nomes, descrições, preços e categorias. Também é possível personalizar logotipo, capa e cores.",
  },
  {
    question: "Como funcionam o frete e o Melhor Envio?",
    answer:
      "Com os recursos de entrega habilitados, o cliente pode consultar o frete pelo CEP no checkout. A integração com Melhor Envio ajuda a emitir etiquetas e despachar os pedidos.",
  },
  {
    question: "Como é feita a entrega de produtos digitais?",
    answer:
      "Produtos digitais podem ser enviados automaticamente por e-mail após a confirmação do pagamento, conforme a configuração da loja.",
  },
  {
    question: "A vitrine pode ser acessada em outros idiomas e moedas?",
    answer:
      "A vitrine oferece português, inglês e espanhol, além de recursos para converter a apresentação dos preços em moedas internacionais. A conversão de preços não altera as opções de pagamento.",
  },
  {
    question: "Qual a diferença entre o plano anual e o Vitalício?",
    answer:
      "O plano anual dá acesso por 12 meses. O Vitalício é pago uma vez e não tem renovação anual. Os valores atuais e os links de compra estão nos cards de planos desta página.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "O contato com a equipe é feito pelo WhatsApp. Como os horários e as condições específicas de suporte não estão detalhados nesta página, confirme essas informações com a equipe antes da compra.",
  },
];
