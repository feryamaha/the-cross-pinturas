# Prompt para o Devin — melhorias visuais inspiradas na Aydara

```text
MELHORIAS VISUAIS THE CROSS — EFEITOS INSPIRADOS NA AYDARA

Site oficial:
https://the-cross-pinturas.vercel.app/

Referências de técnica, não de marca:
- Site: https://aydara-design.vercel.app/
- Repositório: https://github.com/feryamaha/Aydara-Design

Antes de editar, sincronize o local com o remoto oficial:
https://github.com/feryamaha/the-cross-pinturas.git
Branch: main

DEPENDÊNCIAS OBRIGATÓRIAS — SEM SUBSTITUTO CASEIRO
- Instale e use framer-motion, como na Aydara, para reveal de títulos, entrada em cascata, hover editorial, microinterações e FAQ.
- Instale e use three somente para o GridDistortion do footer, com dynamic import e sem SSR, como na Aydara.
- Confira as versões no package.json da Aydara e use versões compatíveis; se three@0.185.1 e framer-motion@12.43.0 já estiverem instalados localmente, mantenha e use, não reverta.
- Proibido trocar framer-motion por CSS caseiro, IntersectionObserver caseiro ou animação improvisada onde o prompt pede efeito da Aydara.
- Proibido trocar o GridDistortion WebGL por CSS, SVG ou deformação falsa.
- Cursor pincel com rastro vermelho pode usar canvas/requestAnimationFrame leve, porque é efeito novo da THE CROSS, mas reveals/hover/FAQ são framer-motion.
- Se alguma dependência falhar, pare e reporte o erro exato. Não invente substituto sem autorização de Fernando.

REGRA PRINCIPAL
A UI atual da THE CROSS foi aprovada por Fernando. Não redesenhe a página, não mude serviços, textos comerciais, prova real, formulário ou estrutura aprovada.
Adicione somente camada de efeitos visuais premium, com identidade THE CROSS: preto grafite, branco quente e vermelho da cruz.
Não copie logo, textos, imagens ou identidade da Aydara. Reaproveite apenas técnicas e padrões de interação.
Verifique licença antes de reutilizar código de componentes ReactBits; se necessário, reimplemente a técnica com código próprio.

1. FOOTER — EFEITO LÍQUIDO NA LOGO, TIPO GRID DISTORTION
Na Aydara, o efeito do footer é GridDistortion: a imagem da logo vira textura em canvas WebGL e deforma como líquido/gelatina conforme posição e velocidade do mouse, voltando ao normal com decaimento suave.
Aplique o mesmo efeito na THE CROSS:
- Alvo: logo completa do footer ou wordmark/símbolo grande da THE CROSS no bloco final escuro.
- Ao mover o mouse sobre a logo, letras/símbolo deformam localmente como tinta líquida e relaxam de volta.
- Parado, logo nítida e legível.
- Força e raio moderados: efeito premium, sem virar bagunça nem prejudicar leitura.
- Carregar WebGL com dynamic import/lazy, só quando o footer estiver perto da viewport.
- Fallback obrigatório: imagem estática da logo completa em mobile, touch, prefers-reduced-motion, sem WebGL ou erro de canvas.
- Manter links, contatos e navegação do footer clicáveis acima do canvas, sem bloquear clique.

2. CURSOR PINCEL COM RASTRO VERMELHO DE CRUZ
Fernando quer o cursor do mouse como pincel com rastro vermelho parecido com a logo da THE CROSS, que é uma cruz pincelada.
Implemente um único cursor customizado, sem empilhar dois efeitos:
- Somente desktop com mouse de verdade: media (hover: hover) and (pointer: fine).
- Pincel pequeno e elegante seguindo o ponteiro com leve atraso/spring, sem esconder totalmente o cursor nativo em áreas de formulário.
- Rastro vermelho de tinta atrás do movimento, com dissipação rápida, lembrando pincelada da cruz: traço irregular, bordas de pincel, respingos discretos.
- Ao passar sobre botões, cards e links, o pincel pode ganhar leve escala e o rastro ficar um pouco mais presente; sem rótulo poluindo a tela.
- Nunca atrapalhar clique, seleção de texto, leitura ou preenchimento do formulário.
- Desligar em mobile/touch, telas sem hover e prefers-reduced-motion.
- Performance: canvas leve ou requestAnimationFrame com limite de partículas; pausar quando a aba estiver oculta; sem travar scroll.
- Se o rastro completo pesar, entregue versão leve com pincel + rastro curto, mantendo o conceito.

3. REVEAL DE TÍTULOS E ENTRADA EM CASCATA
Inspirado em MaskedHeading e RevealGroup/RevealItem da Aydara:
- Títulos de seção sobem com máscara, linha a linha, com leve blur para nítido.
- Cards, etapas do processo, diferenciais e links do footer entram com fade + translate curto e stagger ao entrar na viewport.
- Durações curtas e elegantes. Nada de animação longa atrasando leitura.
- Respeitar prefers-reduced-motion: sem movimento, conteúdo aparece direto.

4. HOVER EDITORIAL EM CARDS E SERVIÇOS
Inspirado nas linhas editoriais e LiquidHover da Aydara:
- Cards de serviço/trabalhos com hover suave: imagem com zoom leve, fundo ou borda reagindo, seta deslizando.
- Botões pílula invertem cor com transição limpa e leve scale.
- Links do header com sublinhado animado.
- Header pode ganhar leve glass/blur ao rolar, sem perder contraste nem cobrir títulos das âncoras.

5. MOBILE — HOVER SIMULADO NO SCROLL
Inspirado no ScrollHover da Aydara:
- Em telas sem hover, o card no centro da tela durante o scroll recebe estado visual de destaque, simulando hover.
- Isso ajuda o futuro uso mobile como app de orçamento.
- Sem movimento exagerado, sem overflow horizontal, alvos de toque generosos e formulário confortável com teclado aberto.

6. FAQ E MICROINTERAÇÕES
- FAQ com abertura suave de altura, ícone girando e borda destacando no hover/foco.
- Manter acessibilidade: foco visível, teclado funcionando, aria-expanded correto.

LIMITES
- Não mude a UI aprovada, serviços, preços, textos, prova real ou formulário além do necessário para os efeitos.
- Não adicione “Pisos e revestimentos”.
- Não exponha TODO ou texto interno.
- Não copie marca, textos ou imagens da Aydara.
- Não use reducedMotion="never"; respeite prefers-reduced-motion.
- WebGL e cursor não podem derrubar performance nem bloquear orçamento.
- Não commite NFTs-CodeBoost--main; sem force push.

VALIDAÇÃO OBRIGATÓRIA
- Rode lint e build.
- Teste desktop 1440px: mover mouse no footer e ver logo deformar e voltar; cursor pincel com rastro vermelho; hover em cards/botões; títulos revelando; FAQ; formulário vazio e preenchido sem enviar WhatsApp real.
- Teste mobile 390px: sem cursor customizado, footer com logo estática legível, cards com destaque no scroll, formulário confortável, sem overflow horizontal.
- Teste prefers-reduced-motion: efeitos desligados ou mínimos, conteúdo legível.
- Muse vai validar depois navegando e clicando como teste de usabilidade UI/UX.
- Commit somente das melhorias visuais e push para origin main.
- Entregue resumo dos efeitos implementados, arquivos/componentes criados, fallback mobile/reduced-motion e hash do commit.
```
