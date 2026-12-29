# Prompt para o Devin — correções prioritárias de usabilidade UI/UX

```text
CORREÇÕES PRIORITÁRIAS DE USABILIDADE UI/UX — THE CROSS

Endereço oficial e único do projeto:
https://the-cross-pinturas.vercel.app/
Esse é o link já anexado no GitHub. Esqueça qualquer outro endereço, especialmente o com “-two”. Não divulgue, não configure e não teste URL morta.

Antes de editar, sincronize o local com o remoto oficial:
https://github.com/feryamaha/the-cross-pinturas.git
Branch: main

PRIORIDADE MÁXIMA — NÃO IGNORE ESTA LISTA
Estas correções já foram pedidas antes e voltaram sem correção na validação de usabilidade.
Trate esta entrega como correção de teste de usabilidade UI/UX, não como ajuste opcional.
Muse é o validador de qualidade do site para Fernando e vai navegar, clicar, usar formulário e conferir cada item depois do deploy.
Só considere concluído quando cada item abaixo estiver demonstrável no site publicado.

1. FAVICON AJUSTADO — CRUZ COM FUNDO BRANCO E CANTOS ARREDONDADOS
- Use o novo favicon enviado ao repositório:
  public/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado.ico
  public/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-512.png
  public/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-192.png
  public/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-180.png
- Favicon deve ser somente a cruz vermelha sobre fundo branco com border radius, legível na aba.
- Mantenha o favicon atual no repositório; não exclua o arquivo antigo. Fernando pode reutilizar futuramente.
- Configure favicon.ico e ícones de metadados para apontar para a versão ajustada.

2. HEADER E ÂNCORAS
- Logo do header: imagem pistola + cruz sem texto embutido e sem fundo branco quadrado.
- Nome ao lado, se mantido, deve ser texto HTML limpo e proporcional.
- Adicione scroll-margin-top nas seções para o título não ficar escondido atrás do header fixo ao clicar em Serviços, Processo, Trabalhos, Dúvidas e Orçamento.

3. CARROSSEL DE TRABALHOS REAIS — CORRIGIR CORTE
- No Caso 1, o depoimento estava cortado à esquerda e o selo ANTES não aparecia.
- Corrija largura do card, overflow, setas e indicadores para nada ficar fora da área visível.
- ANTES e DEPOIS precisam aparecer sempre, com selos legíveis.
- Depoimento inteiro dentro do card, sem texto atrás de seta.
- Sem sobras cortadas dos slides vizinhos confundindo a leitura.
- Caso 2: antes/depois muito parecidos enfraquecem a prova. Use antes com lodo/descascado evidente e depois limpo; se for simulação, rotule como simulação, nunca como case real.
- Não exiba foto com portão social aberto.

4. FORMULÁRIO DE ORÇAMENTO — VALIDAÇÃO REAL
- Hoje o formulário abre WhatsApp mesmo vazio, só com serviço padrão. Isso é erro.
- Exigir pelo menos cidade/bairro e descrição do serviço ou medidas aproximadas antes de abrir WhatsApp.
- Mostrar aviso claro no formulário quando faltar informação, sem abrir aba externa.
- Com dados preenchidos, manter mensagem bem formatada com serviço, cidade/bairro, medidas e detalhes.
- Não invente telefone, preço, prazo ou garantia.

5. FOOTER E LINKS EXTERNOS
- Links de serviço do footer para WhatsApp devem abrir em nova aba, sem tirar o visitante do site.
- Footer mantém logo completa pistola + cruz + texto.
- Avaliar telefone/WhatsApp visível e cidade/região; rede social só se Fernando confirmar.

6. MOBILE COMO FUTURO APP DE ORÇAMENTO
- Fernando já testou a responsividade e aprovou a base, mas as correções acima devem melhorar ainda mais.
- O site precisa funcionar muito bem em mobile porque futuramente será usado como app para realizar trabalhos de orçamento dentro do próprio site.
- Priorize mobile: menu fácil de tocar, carrossel sem corte, formulário confortável com teclado aberto, botões grandes, sem overflow horizontal, leitura sem zoom.
- Teste 390px e também desktop 1440px.

LIMITES
- Não adicione blog/Ideias nesta entrega; esta é só correção prioritária de usabilidade.
- Não adicione “Pisos e revestimentos”.
- Não exponha TODO, bastidores ou texto interno.
- Não commite NFTs-CodeBoost--main; sem force push.

VALIDAÇÃO OBRIGATÓRIA ANTES DE ENTREGAR
- Rode lint e build.
- Navegue no site como usuário: header, âncoras, hero, serviços, processo, trabalhos, FAQ, formulário vazio, formulário preenchido, footer.
- Confira favicon na aba, logo do header, logo completa do footer, ANTES/DEPOIS, depoimento inteiro e validação do formulário.
- Faça screenshots desktop e mobile das áreas corrigidas.
- Commit somente das correções e push para origin main.
- Entregue checklist item a item dizendo onde cada correção foi feita e o hash do commit.
```
