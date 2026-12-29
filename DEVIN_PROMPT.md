# Prompt para o Devin — THE CROSS a partir do fork de NFTs-CodeBoost-

Copie e cole o bloco abaixo no Devin, dentro do repositório forkado de `feryamaha/NFTs-CodeBoost-`.

```text
Você vai refatorar este repositório para transformar a landing page atual, criada num curso da CodeBoost, na landing page oficial da THE CROSS — Pinturas e Acabamentos, empresa de pintura residencial e comercial de Marília/SP e região.

OBJETIVO
Reutilizar a mesma codebase e a mesma estrutura visual/componentizada deste projeto Next.js + React, sem começar do zero e sem trocar a stack. O resultado deve ser uma landing page profissional, desktop-first sem quebrar o mobile, com estratégia de funil para conduzir o visitante até pedir orçamento pelo WhatsApp.

STACK E BASE QUE DEVEM SER PRESERVADAS
- Next.js 15, React 19, Tailwind CSS 3, Swiper e Radix Accordion já presentes no package.json.
- App Router em src/app, componentes em src/components, assets em src/assets, Container, Header, Footer, TitleSection, carrosséis com Swiper e FAQ com Accordion.
- Não migrar para TypeScript nesta etapa, não trocar Tailwind por outra biblioteca e não adicionar dependência sem necessidade comprovada.
- Antes de editar, rode o projeto, tire screenshots desktop e mobile da versão atual e mapeie cada componente existente para a nova seção correspondente.
- Corrija inconsistências encontradas sem reescrever tudo: imports, nomes com erro de digitação apenas quando seguro, classes Tailwind inválidas, responsividade e acessibilidade.

MAPEAMENTO DA ESTRUTURA ATUAL PARA A THE CROSS
1. Header atual -> Header THE CROSS: logo/nome, links Serviços, Processo, Trabalhos, Dúvidas e CTA fixo “Pedir orçamento”.
2. SectionHero atual -> Hero de impacto em tela cheia ou quase cheia.
3. SectionCarrousel + CardNFT -> carrosséis de ambientes/serviços e, depois, galeria do trabalho real entregue.
4. SectionCollectors + CardCollectors -> diferenciais/prova de confiança e processo de trabalho, reaproveitando o layout em cards/lista.
5. SectionBanner -> banner de conversão antes do FAQ, com chamada forte para orçamento.
6. SectionQuestions -> FAQ real de pintura, usando o Accordion existente.
7. Footer atual -> Footer THE CROSS com slogan, cidade/região, serviços e CTA final.

HERO BANNER OBRIGATÓRIO
- Carrossel de imagens em tela cheia, transição suave a cada 3 segundos, com pausa no hover/foco e respeito a prefers-reduced-motion.
- Quatro imagens ilustrativas/fictícias de ambientes pintados: sala interna pintada, fachada externa pintada, portão pintado e piso pintado/revestido.
- As imagens fictícias devem ser tratadas como ilustrativas; não afirmar que são trabalhos executados pela THE CROSS. Se houver legenda, usar “imagem ilustrativa”.
- Overlay escuro suficiente para leitura, sem esconder a imagem.
- Título principal: “O maior pintor do mundo está pintando a sua casa.”
- Assinatura de fé discreta: “A cruz é o pincel do Autor.”
- Subtítulo: “Pintura residencial e comercial em Marília e região, com preparo, acabamento fino e entrega registrada.”
- CTA primário: “Pedir orçamento pelo WhatsApp”.
- CTA secundário: “Ver como trabalhamos”, rolando para o processo.
- Indicadores do carrossel acessíveis e navegação por teclado.

ESTRATÉGIA DE FUNIL DA PÁGINA
A página deve conduzir o cliente nesta ordem, sem parecer panfleto:
1. Desejo: hero com ambientes pintados e promessa clara.
2. Identificação da dor: parede manchada, fachada desgastada, portão sem vida, imóvel para alugar/devolver, obra parada por falta de acabamento.
3. Solução: serviços da THE CROSS — pintura interna, fachada externa, portões e ferragens, pisos, pintura para locação/devolução e restauração/acabamento.
4. Confiança: processo profissional em etapas — avaliação, proteção do ambiente, preparo da superfície, fundo quando necessário, pintura em demãos, revisão e entrega registrada.
5. Prova real: usar somente as fotos autorizadas do portão branco entregue. Não usar foto, nome ou referência de vizinho/cliente não autorizado. Não expor bastidores, problemas, correções ou detalhes internos do serviço.
6. Diferenciais: orçamento prévio por fotos, visita técnica quando necessária, cálculo de tinta/material, prazo combinado, fotos de antes/depois autorizadas e limpeza pós-pintura.
7. Quebra de objeções: FAQ sobre orçamento por foto, material incluso ou à parte, prazo, preparo, garantia do serviço, formas de pagamento e atendimento em Marília/região. Não inventar garantia, preço, prazo ou forma de pagamento não confirmados; deixe TODO visível no código onde faltar confirmação do dono.
8. Conversão final: banner forte + formulário simples ou montador de mensagem que gere texto pronto para WhatsApp com tipo de serviço, bairro/cidade, medidas aproximadas e descrição.
9. CTA repetido com moderação: header, hero, após prova real, banner final e botão flutuante no mobile.

DIREÇÃO VISUAL
- Desktop é prioridade de qualidade: layout amplo, grid de até 1240-1280px, tipografia grande, respiro, alinhamento preciso e imagens grandes.
- Mobile continua excelente: sem overflow horizontal, CTA alcançável, carrossel utilizável e texto legível.
- Paleta da marca: preto grafite, branco quente, vermelho THE CROSS como acento e cinzas neutros. Remover azul/roxo/verde NFT e qualquer referência a NFT, coleção, Ethereum, carteira ou marketplace.
- Tipografia: manter Poppins para títulos e Inter para texto, se já estiverem no layout; ajustar pesos e tamanhos para hierarquia clara.
- Cards com bordas discretas, raio consistente, sombras suaves e hover contido. Nada de visual genérico de template SaaS.
- Imagens com object-cover, aspect-ratio definido, alt text descritivo e loading adequado; hero com prioridade.

CONTEÚDO E VERDADE
- Empresa: THE CROSS — Pinturas e Acabamentos.
- Cidade-base: Marília/SP e região.
- Slogan: “O maior pintor do mundo está pintando a sua casa.”
- Assinatura: “A cruz é o pincel do Autor.”
- Não inventar depoimentos, avaliações, número de clientes, anos de experiência, certificações, garantia ou trabalhos concluídos.
- O único trabalho real exibido nesta versão é o portão branco entregue e autorizado.
- Imagens fictícias do hero são ilustrativas.
- Não publicar telefone/WhatsApp inventado. Use uma constante única WHATSAPP_NUMBER com TODO para o dono preencher; enquanto estiver vazia, o CTA deve rolar para a seção de orçamento e não abrir número falso.

ENTREGA TÉCNICA
- Atualize title, description, Open Graph e favicon com a identidade THE CROSS.
- Remova assets NFT não utilizados somente depois de confirmar que nenhum import os referencia.
- Mantenha os componentes pequenos e nomeados pelo domínio da pintura quando a renomeação for segura.
- Rode lint e build; corrija todos os erros.
- Teste desktop 1440px, notebook 1280px, tablet 768px e mobile 390px.
- Verifique: carrossel de 3 segundos, pausa no hover/foco, menu mobile, FAQ, CTAs, formulário/montador de mensagem, ausência de overflow e contraste.
- Entregue um resumo final com: componentes reaproveitados, componentes renomeados/criados, imagens que precisam ser substituídas, TODOs de conteúdo e resultado de lint/build.
```

## Assets que devem acompanhar o fork

- Fotos finais autorizadas do portão branco entregue: frente completa, social aberto e parte interna.
- Logo THE CROSS aprovada.
- Quatro imagens ilustrativas do hero: ambiente interno, fachada externa, portão e piso pintado.

## Decisões pendentes do Fernando

- Nome público do repositório THE CROSS no GitHub.
- Número oficial de WhatsApp para os CTAs.
- Confirmar garantia, formas de pagamento e raio de atendimento antes de publicar essas informações.
