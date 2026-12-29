# Prompt urgente para o Devin — corrigir a UI inteira da THE CROSS

Copie e cole no Devin, no projeto local atualizado com `https://github.com/feryamaha/the-cross-pinturas`.

```text
CORREÇÃO GERAL E OBRIGATÓRIA DA UI — THE CROSS

O dono rejeitou a UI atual publicada. Não faça remendo cosmético. Corrija o site inteiro usando como referências obrigatórias:
1. A UI original do projeto NFTs CodeBoost, que era a codebase base e não deveria ter sido descaracterizada.
2. A UI da Aydara Design do próprio Fernando: https://aydara-design.vercel.app
   Antes de editar, abra e analise a Aydara em desktop e mobile: hierarquia editorial, largura de leitura, respiro, tipografia proporcional, seções claras/escuras alternadas, cards contidos, processo, FAQ e footer. Se o repositório da Aydara estiver disponível na conta/local do Fernando, consulte o código dele; se não estiver acessível, use o site publicado como referência visual e registre isso no resumo. Não invente que consultou código inacessível.

ERROS QUE DEVEM SER REMOVIDOS
- Remova todos os SVGs ilustrativos de ambiente criados para hero/cards: sala, fachada, portão, piso, cozinha, comércio ou qualquer desenho vetorial fingindo ambiente pintado.
- Use somente imagens fotográficas realistas já enviadas ao repositório em:
  public/images/the-cross/hero/ambiente-interno-pintado.webp
  public/images/the-cross/hero/fachada-externa-pintada.webp
  public/images/the-cross/hero/portao-pintado.webp
- Essas três imagens são ilustrativas de ambientes pintados; podem ter legenda discreta “imagem ilustrativa”, sem selo gigante sobre a foto.
- Remova completamente “Pisos e revestimentos”, “piso pintado”, “piso envernizado” e qualquer serviço de piso/revestimento de todas as áreas: hero, serviços, cards, formulário de orçamento, footer, FAQ, metadados e textos. O dono nunca autorizou esse serviço.
- Remova do site a foto “portão social aberto”. Não exiba portao-branco-social-aberto.jpg em nenhuma seção.
- Organize a prova real com no máximo três fotos fechadas e bem escolhidas: vista da rua/frente completa como principal, frente detalhada e vista interna somente se o enquadramento ficar limpo. Não repita ângulos parecidos nem transforme a prova real em carrossel bagunçado de quatro cards iguais.
- Remova qualquer TODO(Fernando) visível para o visitante. TODO pode ficar somente em comentário de código, nunca renderizado na página.
- Não exponha bastidores, problemas, correções, nome de cliente ou vizinho não autorizado.

SERVIÇOS AUTORIZADOS
Use somente serviços de pintura coerentes com a THE CROSS:
- Pintura interna
- Fachada externa
- Portões e ferragens
- Pintura para locação e devolução de imóveis
- Restauração e acabamento de superfícies pintadas
Não adicione piso, revestimento, impermeabilização, elétrica, marcenaria ou qualquer serviço novo sem autorização expressa do dono.

DIREÇÃO DE UI — REFAZER A HIERARQUIA, NÃO SÓ TROCAR COR
A UI atual ficou toda preta, com cards genéricos, títulos gigantes, largura mal resolvida e aparência de template. Corrija assim:

1. Sistema visual
- Explore a logomarca THE CROSS como identidade: cruz vermelha pincelada, preto grafite, branco quente e vermelho de acento.
- A logo não pode ficar como quadradinho branco perdido no header/footer. Trate fundo, recorte, tamanho e contraste para ela parecer marca profissional. Se necessário, crie versão com fundo transparente a partir do arquivo aprovado, sem redesenhar a marca.
- Use o vermelho com parcimônia: CTA, pequenos rótulos, linha de destaque e detalhes da cruz. Não pinte a página inteira de vermelho nem de preto.
- Alterne seções claras e escuras como uma landing editorial: hero fotográfico, serviços claros, processo com respiro, prova real destacada, diferenciais contidos, FAQ legível e footer forte.
- Container máximo entre 1180px e 1240px, padding lateral consistente e alinhamento em grade. Nada encostado na borda nem esticado pela tela inteira sem critério.

2. Tipografia e largura
- Hero desktop: título com clamp proporcional, máximo aproximado de 56-64px, line-height entre 1.02 e 1.08, largura máxima de leitura entre 680px e 760px.
- O título “O maior pintor do mundo está pintando a sua casa.” não pode ocupar quatro linhas gigantes nem quebrar como no print rejeitado. Ele deve caber em duas ou três linhas elegantes no desktop.
- Títulos de seção desktop entre 36px e 48px. Subtítulos e textos entre 16px e 20px, com largura de leitura controlada.
- Mobile: título do hero entre 36px e 44px, sem overflow, sem palavra cortada e sem CTA fora da tela.
- Use a escala tipográfica da Aydara/CodeBoost como referência de proporção; não aumente fonte para preencher espaço.

3. Header
- Header limpo, fixo ou absoluto com contraste real sobre o hero.
- Logo legível, nome THE CROSS, navegação curta e CTA “Pedir orçamento”.
- Sem faixa vermelha solta, sem logo minúscula, sem menu desalinhado e sem sobreposição com o título.

4. Hero
- Carrossel fotográfico realista com as três imagens enviadas, transição suave a cada 3 segundos, pausa no hover/foco e prefers-reduced-motion.
- Imagem em tela cheia ou quase cheia, object-cover, overlay gradiente escuro apenas onde o texto está.
- Conteúdo alinhado ao container, não colado na esquerda da viewport.
- CTA primário e secundário proporcionais, sem botão gigante.
- Indicadores discretos e legenda ilustrativa pequena.

5. Serviços
- Cards liderados por imagem fotográfica ou composição editorial limpa, não ícone solto em card preto vazio.
- No máximo quatro serviços principais na primeira dobra da seção; locação/devolução pode entrar como bloco de destaque separado.
- Remover setas enormes de carrossel quando todos os cards cabem no desktop. Carrossel só onde houver necessidade real e controles proporcionais.

6. Processo e diferenciais
- Processo em linha do tempo ou grade editorial com números, títulos curtos e texto enxuto.
- Diferenciais sem repetir seis cards pretos iguais. Agrupe, hierarquize e use espaço em branco.
- Nenhum texto interno, TODO ou observação para o dono pode aparecer para o cliente.

7. Prova real
- Seção com foto principal grande do portão branco fechado e, no máximo, duas fotos de apoio bem enquadradas.
- Sem foto social aberto, sem repetição de ângulo e sem selo “TRABALHO REAL” gigante em todas as imagens. Um rótulo discreto basta.
- Texto curto: trabalho entregue em Marília/SP, preparo e acabamento. Sem bastidor e sem nome do cliente.

8. Banner, orçamento, FAQ e footer
- Banner de conversão com imagem fotográfica realista ou fundo de marca bem composto, título proporcional e CTA claro.
- Formulário/montador de orçamento limpo, campos alinhados, sem opção de piso/revestimento.
- FAQ com largura de leitura confortável e respostas sem TODO visível.
- Footer redesenhado: logo tratada, slogan, assinatura de fé, navegação, serviços autorizados, cidade/região e CTA. Sem buraco preto gigante, sem colunas perdidas na direita e sem serviço não autorizado.

REFERÊNCIAS E LIMITES
- Preserve a codebase Next/React/Tailwind e os componentes originais reaproveitáveis do CodeBoost; corrija a UI dentro dessa estrutura.
- Use a Aydara como referência de refinamento editorial e proporção, não para copiar textos, marca ou serviços de tecnologia.
- Não recrie o site em outra stack.
- Não commite NFTs-CodeBoost--main; ela continua local e ignorada.
- Não force push.
- Remote oficial: https://github.com/feryamaha/the-cross-pinturas.git, branch main.

VALIDAÇÃO OBRIGATÓRIA ANTES DE ENTREGAR
- Rode lint e build.
- Tire e analise screenshots desktop 1440px, notebook 1280px, tablet 768px e mobile 390px.
- Confira visualmente hero, header, serviços, processo, prova real, diferenciais, banner, orçamento, FAQ e footer.
- Busque no código e na página renderizada por: “Pisos e revestimentos”, “piso envernizado”, “social aberto”, “TODO(Fernando)” visível e arquivos SVG de ambiente. Todos devem estar ausentes da UI.
- Confirme que as três imagens fotográficas do hero carregam e trocam a cada 3 segundos.
- Confirme que não há overflow horizontal, título cortado, logo ilegível ou card vazio.
- Faça commit somente da correção e push para origin main.
- Entregue resumo com o que foi removido, como a Aydara e o CodeBoost foram usados como referência, screenshots/validações e hash do commit.
```
