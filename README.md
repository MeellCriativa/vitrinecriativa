# Vitrine Criativa

Crie uma landing page de vendas para o Vitrine Criativa, da Meell Criativa, com identidade visual delicada em lilás, branco e rosa pastel.

Quero um visual:

moderno

feminino

candy color

profissional

com cards arredondados

sombras suaves

glassmorphism

botões lilás com brilho passando, hover e efeito flutuante

animações leves

totalmente responsiva para celular

Estrutura:

Hero:
Seu trabalho merece uma vitrine tão linda quanto ele 💜
Texto explicando que a Vitrine Criativa permite criar um catálogo online personalizado para produtos digitais e físicos.
Botão: Criar minha Vitrine

Benefícios:

catálogo personalizado

cores e identidade da marca

produtos digitais e físicos

integração com WhatsApp

opção de frete com Melhor Envio

link próprio para compartilhar

painel para administrar a loja

Seção explicando:
Digital ou físico? A Vitrine é para você.

Seção Melhor Envio:
Explique que o cliente informa o CEP, vê as opções de frete e escolhe a modalidade disponível.

Como funciona:
Criar conta → personalizar → cadastrar produtos → compartilhar o link.

Criar espaço bonito para mockups e prints reais da Vitrine.

Planos:

FREE
R$ 0
Botão: Começar grátis

Mensal
Botão: Assinar mensal
https://pay.cakto.com.br/3cmcdku

Trimestral
Botão: Assinar trimestral
https://pay.cakto.com.br/3f86x7f_1070378

Anual (Mais vendido)
Destacar como Mais vantajoso que sai 8,33 reais por mês se for no cartão de crédito!
Botão bonito e dinamico: Quero o plano anual
https://pay.cakto.com.br/x6s5mes

FAQ.

CTA final:
Seu trabalho já é incrível. Agora ele merece uma Vitrine à altura. ✨
Botão: Criar minha Vitrine focado no plano anual

Adicionar no rodapé:
Vitrine Criativa — por Meell Criativa

Não criar aparência de SaaS corporativo genérico. Quero bastante personalidade, delicadeza e a graciosidade da marca Meell Criativa.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://vitrinecriativa.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/df6c8190-cd3e-4f72-98c1-cc037270d7ce).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Meta Pixel

O Meta Pixel só carrega após consentimento de marketing, uma vez por documento.
Aceitar ou recusar é opcional para comprar. **Preferências de cookies** permite
rever a escolha; a revogação alcança as outras abas da mesma origem. GPC ou DNT
ativo prevalece sobre uma aceitação anterior. Sem JavaScript não há rastreamento.

### Configuração

O ID do Pixel fica na variável de ambiente `VITE_META_PIXEL_ID` — nunca no código.

- **Local**: crie `.env` (não versionado) a partir de `.env.example`:

  ```sh
  cp .env.example .env
  # valor fornecido: VITE_META_PIXEL_ID=1444679157372640
  ```

- **Lovable / produção**: `npm run build` usa o modo `production` do Vite e lê
  `VITE_META_PIXEL_ID` do `.env.production` versionado na raiz. Esse arquivo
  contém apenas o ID público do Pixel; não é necessário cadastrá-lo em Secrets.

Depois de alterar a variável, reinicie o `npm run dev` ou gere um novo build.

### Eventos

`PageView` acompanha a rota resolvida (caminho e consulta). Uma âncora como
`#faq` não é outra página. Ao aceitar, registra-se apenas a página atual, sem
reconstruir o histórico anterior. `ViewContent` ocorre quando a imagem da
oferta entra na tela, uma vez por visualização da página.

A landing não contém formulário de cadastro nem checkout. Os links dos planos
Anual e Vitalício abrem seus respectivos checkouts externos. Um clique real
nesses links registra `InitiateCheckout` quando o Pixel está autorizado;
isso indica uma tentativa, não confirma que o checkout carregou ou que houve
pagamento. O contato geral pelo WhatsApp não dispara esse evento.

| Evento             | Sinal necessário no fluxo responsável                   |
| ------------------ | ------------------------------------------------------- |
| `Lead`             | Cadastro ou envio de formulário aceito.                 |
| `InitiateCheckout` | Clique em um destino de plano; não confirma pagamento.  |
| `AddPaymentInfo`   | Dados de pagamento informados e aceitos.                |
| `Purchase`         | Pedido com pagamento aprovado, verificado pelo backend. |

`trackInitiateCheckout` descreve o plano e seu valor publicado, sem incluir
dados de comprador. `trackConfirmedConversion` recebe o nome de uma das três
primeiras etapas e o UUID estável da tentativa quando esse sinal estiver
disponível no fluxo responsável. `Purchase` tem entrada separada:
`trackVerifiedPurchase(orderId, checkoutToken)`. Para ligá-la no checkout, o
chamador precisa estar no fluxo da oferta Vitrine Criativa e possuir a sessão
do pedido; **não instalar globalmente nas vendas de outros lojistas**. O adaptador
consulta `payments?action=payment_status` do backend configurado no build do
checkout (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, chave pública).
Não requer credencial privada nem alteração na função. Envia `{value, currency:
"BRL"}` somente para o mesmo pedido, liquidado, aprovado/capturado, com total
positivo em BRL. Não pede `refresh`, não captura nem cria pagamento. A landing
não lê tokens de query string, não recebe callbacks de outros sites e não
compartilha o consentimento local automaticamente com outra origem.

Os cinco parâmetros de campanha (`utm_source`, `utm_medium`, `utm_campaign`,
`utm_content` e `utm_term`) são copiados dos links de entrada para destinos
HTTPS de compra e contato, preservando a consulta já existente. Só são aceitos
valores curtos com caracteres seguros; outros parâmetros, inclusive e-mail e
tokens, não são copiados. Os valores não devem conter dados pessoais.

A deduplicação usa UUID por evento/pedido e `eventID` estável; armazenamento
local cobre recargas e Web Locks coordenam abas quando disponíveis. O payload
não inclui dados de formulário, cartão ou token. Como o SDK também lê a URL e o
referenciador, o rastreamento é bloqueado em endereços com parâmetros fora da
lista de campanha (`utm_source/medium/campaign/term/content/id`, `fbclid`) ou
do catálogo (`produto` e `valor`, somente UUIDs públicos). Não
incluir dados pessoais nos nomes de campanhas.

No Gerenciador de Eventos, conferir a fonte de dados e eventuais permissões
de tráfego do domínio. Não configurar eventos automáticos por clique que
dupliquem os eventos do código, nem correspondência avançada automática com
dados de clientes. A confirmação de recebimento em “Testar eventos” depende
de um ambiente autorizado com o Pixel habilitado e consentimento concedido.
