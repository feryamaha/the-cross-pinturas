# Prompt para o Devin — THE CROSS usando a codebase local do CodeBoost

Copie e cole o bloco abaixo no Devin, aberto na pasta local `/home/fernando/devproj/the-cross-pinturas`.

```text
Você vai transformar a landing page original do projeto CodeBoost, já baixada localmente, na landing page oficial da THE CROSS — Pinturas e Acabamentos, empresa de pintura residencial e comercial de Marília/SP e região.

CONTEXTO LOCAL OBRIGATÓRIO
- Pasta de trabalho: /home/fernando/devproj/the-cross-pinturas
- Dentro dela existe a pasta local NFTs-CodeBoost--main, com o código original do projeto base.
- Dentro dela também existem public/images/the-cross com logo e fotos autorizadas, README.md e DEVIN_PROMPT.md.
- Repositório remoto oficial: https://github.com/feryamaha/the-cross-pinturas
- Configure ou confira o remote origin apontando exatamente para https://github.com/feryamaha/the-cross-pinturas.git antes de qualquer commit/push.

REGRA PRINCIPAL: NÃO RECRIAR CÓDIGO
- Você NÃO pode recriar o site do zero.
- Você NÃO pode inventar outra estrutura, outro scaffold ou componentes novos fingindo que reaproveitou.
- Você deve usar o código original de NFTs-CodeBoost--main como base real e apenas refatorar esse código para a THE CROSS.
- Preserve a stack e a arquitetura originais: Next.js 15, React 19, Tailwind CSS 3, Swiper, Radix Accordion, App Router, Container, Header, Footer, TitleSection, carrosséis e FAQ existentes.
- Não migrar para TypeScript nesta etapa, não trocar Tailwind por outra biblioteca e não adicionar dependência sem necessidade comprovada.

REGRA DE GITIGNORE E COMMIT
- A pasta NFTs-CodeBoost--main é somente referência local de desenvolvimento.
- Ela NÃO pode ser commitada e NÃO pode subir para o GitHub.
- Antes de mover, copiar ou editar qualquer arquivo, adicione ao .gitignore da raiz exatamente:
  NFTs-CodeBoost--main/
- Depois rode git status e confirme que NFTs-CodeBoost--main não aparece como arquivo para commit.
- Se ela aparecer no git status, pare, corrija o .gitignore e só continue quando ela estiver ignorada.
- Nunca use git add . sem antes conferir git status --short e garantir que a pasta base não entrou.

ESTRUTURA FINAL OBRIGATÓRIA DO SCAFFOLD
Promova o conteúdo original do projeto base para a raiz de the-cross-pinturas, preservando o src original como src final. O resultado deve ser um projeto Next real na raiz:

the-cross-pinturas/
  package.json
  package-lock.json
  next.config.mjs
  tailwind.config.js
  postcss.config.js ou postcss.config.mjs, conforme o original
  jsconfig.json
  components.json, se existir no original
  public/
    images/the-cross/
      logo-the-cross.webp
      portao-branco-frente.jpg
      portao-branco-social.jpg
      portao-branco-social-aberto.jpg
      portao-branco-interna.jpg
      portao-branco-vista-rua.jpg
  src/
    app/
    components/
    assets/
    lib/
  .gitignore
  README.md
  DEVIN_PROMPT.md
  NFTs-CodeBoost--main/   <- local, ignorada, NÃO commitada

Proibido:
- src/src
- package.json dentro de src
- projeto final dentro de NFTs-CodeBoost--main
- commitar NFTs-CodeBoost--main
- apagar public/images/the-cross
- sobrescrever README.md ou DEVIN_PROMPT.md da THE CROSS com arquivos do projeto NFT sem mesclar conscientemente

Ao promover os arquivos:
- Preserve public/images/the-cross exatamente como está.
- Se o projeto base tiver public com SVGs genéricos do Next, só mantenha o que for realmente usado; não apague as imagens da THE CROSS.
- Mantenha README.md e DEVIN_PROMPT.md da THE CROSS na raiz; atualize o README somente se necessário para refletir o projeto final.
- Atualize o name do package.json para the-cross-pinturas, sem trocar scripts nem dependências sem necessidade.
- Confira aliases do jsconfig e imports @/ depois da promoção.

OBJETIVO DA LANDING
Landing page profissional, desktop-first sem quebrar o mobile, com estratégia de funil para conduzir o visitante até pedir orçamento pelo WhatsApp e contratar a THE CROSS.

MAPEAMENTO DOS COMPONENTES ORIGINAIS PARA A THE CROSS
Refatore os componentes existentes, sem recriar a página do zero:
1. Header original -> Header THE CROSS: logo/nome, links Serviços, Processo, Trabalhos, Dúvidas e CTA fixo “Pedir orçamento”.
2. SectionHero original -> Hero banner com carrossel de ambientes pintados.
3. SectionCarrousel + CardNFT -> carrosséis de serviços/ambientes e galeria do trabalho real entregue, renomeando apenas quando seguro.
4. SectionCollectors + CardCollectors -> diferenciais, confiança e processo de trabalho, reaproveitando layout em cards/lista.
5. SectionBanner -> banner de conversão antes do FAQ.
6. SectionQuestions -> FAQ real de pintura com o Accordion existente.
7. Footer original -> Footer THE CROSS com slogan, cidade/região, serviços e CTA final.
8. Container e TitleSection devem continuar sendo usados para manter o ritmo visual original.

HERO BANNER OBRIGATÓRIO
- Carrossel de imagens em tela cheia ou quase cheia, transição suave a cada 3 segundos.
- Pausa no hover/foco e respeito a prefers-reduced-motion.
- Quatro imagens ilustrativas/fictícias de ambientes pintados: sala interna pintada, fachada externa pintada, portão pintado e piso pintado/revestido.
- Imagens fictícias são ilustrativas; não afirmar que são trabalhos executados pela THE CROSS. Se houver legenda, usar “imagem ilustrativa”.
- Overlay escuro suficiente para leitura, sem esconder a imagem.
- Título principal: “O maior pintor do mundo está pintando a sua casa.”
- Assinatura de fé discreta: “A cruz é o pincel do Autor.”
- Subtítulo: “Pintura residencial e comercial em Marília e região, com preparo, acabamento fino e entrega registrada.”
- CTA primário: “Pedir orçamento pelo WhatsApp”.
- CTA secundário: “Ver como trabalhamos”, rolando para o processo.
- Indicadores acessíveis e navegação por teclado.

ESTRATÉGIA DE FUNIL
A página deve conduzir o cliente nesta ordem:
1. Desejo: hero com ambientes pintados e promessa clara.
2. Dor: parede manchada, fachada desgastada, portão sem vida, imóvel para alugar/devolver, acabamento parado.
3. Solução: pintura interna, fachada externa, portões e ferragens, pisos, pintura para locação/devolução e restauração/acabamento.
4. Confiança: processo em etapas — avaliação, proteção do ambiente, preparo da superfície, fundo quando necessário, pintura em demãos, revisão e entrega registrada.
5. Prova real: somente fotos autorizadas em public/images/the-cross do portão branco entregue. Não usar foto, nome ou referência de vizinho/cliente não autorizado. Não expor bastidores, problemas, correções ou detalhes internos do serviço.
6. Diferenciais: orçamento prévio por fotos, visita técnica quando necessária, cálculo de tinta/material, prazo combinado, fotos antes/depois autorizadas e limpeza pós-pintura.
7. Objeções: FAQ sobre orçamento por foto, material incluso ou à parte, prazo, preparo, garantia, pagamento e atendimento em Marília/região. Não inventar garantia, preço, prazo ou pagamento não confirmados; deixe TODO no código onde faltar confirmação.
8. Conversão final: banner forte + formulário simples ou montador de mensagem para WhatsApp com tipo de serviço, bairro/cidade, medidas aproximadas e descrição.
9. CTA repetido com moderação: header, hero, após prova real, banner final e botão flutuante no mobile.

DIREÇÃO VISUAL
- Desktop é prioridade: grid amplo de até 1240-1280px, tipografia grande, respiro, alinhamento preciso e imagens grandes.
- Mobile excelente: sem overflow horizontal, CTA alcançável, carrossel utilizável e texto legível.
- Paleta: preto grafite, branco quente, vermelho THE CROSS como acento e cinzas neutros.
- Remover azul/roxo/verde NFT e qualquer referência a NFT, coleção, Ethereum, carteira ou marketplace.
- Manter Poppins para títulos e Inter para texto, se já estiverem no layout original.
- Cards com bordas discretas, raio consistente, sombras suaves e hover contido.
- Imagens com object-cover, aspect-ratio definido, alt text descritivo e loading adequado; hero com prioridade.

CONTEÚDO E VERDADE
- Empresa: THE CROSS — Pinturas e Acabamentos.
- Cidade-base: Marília/SP e região.
- Slogan: “O maior pintor do mundo está pintando a sua casa.”
- Assinatura: “A cruz é o pincel do Autor.”
- Não inventar depoimentos, avaliações, número de clientes, anos de experiência, certificações, garantia ou trabalhos concluídos.
- Único trabalho real exibido: portão branco entregue e autorizado.
- Não publicar WhatsApp inventado. Use constante única WHATSAPP_NUMBER com TODO; enquanto vazia, CTA rola para a seção de orçamento.

VALIDAÇÃO ANTES DO COMMIT
- Rode npm install somente se necessário para validar localmente; não commite node_modules.
- Rode npm run lint e npm run build; corrija todos os erros.
- Teste desktop 1440px, notebook 1280px, tablet 768px e mobile 390px.
- Verifique carrossel de 3 segundos, pausa no hover/foco, menu mobile, FAQ, CTAs, montador de mensagem, contraste e ausência de overflow.
- Rode git status --short e confirme novamente que NFTs-CodeBoost--main não aparece.
- Confira git remote -v e confirme origin em https://github.com/feryamaha/the-cross-pinturas.git.

COMMIT E PUSH
- Faça commit somente do projeto final da THE CROSS na raiz.
- Mensagem sugerida: feat: build THE CROSS landing from CodeBoost codebase
- Faça push para a branch main do repositório https://github.com/feryamaha/the-cross-pinturas.
- Se o push for rejeitado por histórico remoto existente, não force push. Pare, mostre o erro, faça pull/rebase com cuidado preservando public/images/the-cross, README.md e DEVIN_PROMPT.md, e só então tente novamente.
- Nunca force push sem autorização expressa do Fernando.

ENTREGA FINAL
Entregue um resumo com:
- estrutura final da raiz e de src;
- confirmação de que NFTs-CodeBoost--main ficou no .gitignore e fora do commit;
- componentes originais reaproveitados e como foram refatorados;
- resultado de lint/build;
- URL do repositório e hash do commit enviado;
- TODOs restantes de conteúdo, especialmente WhatsApp oficial, garantia, pagamento e raio de atendimento.
```

## Assets já no repositório

- `public/images/the-cross/logo-the-cross.webp`
- `public/images/the-cross/portao-branco-frente.jpg`
- `public/images/the-cross/portao-branco-social.jpg`
- `public/images/the-cross/portao-branco-social-aberto.jpg`
- `public/images/the-cross/portao-branco-interna.jpg`
- `public/images/the-cross/portao-branco-vista-rua.jpg`

## Pendências do Fernando

- Número oficial de WhatsApp para os CTAs.
- Confirmar garantia, formas de pagamento e raio de atendimento antes de publicar essas informações.
