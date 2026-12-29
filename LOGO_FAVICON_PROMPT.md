# Prompt para o Devin — atualizar favicon, logo do header e preservar logo do footer

Copie e cole no Devin, no projeto local sincronizado com `https://github.com/feryamaha/the-cross-pinturas`.

```text
ATUALIZAÇÃO OBRIGATÓRIA DE LOGO E FAVICON — THE CROSS

Antes de editar, sincronize o projeto local com o remoto oficial:
https://github.com/feryamaha/the-cross-pinturas.git
Branch: main

Use exatamente os arquivos já enviados ao repositório:
- public/images/the-cross/logo/logo-pistola-cruz-transparente-320.png
- public/images/the-cross/logo/logo-somente-cruz-transparente-320.png
- public/images/the-cross/logo/logo-somente-cruz-transparente-512.png
- public/images/the-cross/logo/favicon-somente-cruz.ico
- public/images/the-cross/logo-the-cross.webp  <- logo completa original, com pistola, cruz e texto

REGRA PRINCIPAL: CADA LOGO NO SEU LUGAR
1. FAVICON: somente a cruz vermelha, sem pistola e sem texto.
2. HEADER: logo sem texto, somente pistola + cruz, fundo transparente.
3. FOOTER: manter a logo completa atual, com pistola + cruz + texto. Não modificar, não recortar, não trocar pela versão sem texto.

FAVICON — SOMENTE A CRUZ
- Atualize o favicon do Next.js usando somente a cruz vermelha.
- Use public/images/the-cross/logo/favicon-somente-cruz.ico como base do favicon.ico do projeto, no local correto da estrutura atual, por exemplo src/app/favicon.ico e/ou public/favicon.ico, conforme a convenção já usada no projeto.
- Configure também os ícones nos metadados do layout usando logo-somente-cruz-transparente-512.png e, se a estrutura pedir, a versão 320.
- Remova qualquer favicon antigo, ícone padrão do Next/Vercel ou logo completa usada como favicon.
- Confira no navegador que a aba mostra somente a cruz vermelha, legível em tamanho pequeno.

HEADER — PISTOLA + CRUZ, SEM TEXTO
- Troque a logo do header para:
  /images/the-cross/logo/logo-pistola-cruz-transparente-320.png
- Fundo transparente de verdade: nada de quadrado branco atrás da logo.
- Ao lado da imagem, o nome “THE CROSS” pode continuar como texto HTML do header, se já fizer parte da navegação; o que não pode é usar a imagem da logo completa com texto embutido no header.
- Ajuste tamanho, alinhamento e respiro para a pistola e a cruz ficarem legíveis sem estourar a altura do header.
- Teste header sobre hero claro e escuro; se o fundo do header for escuro, garanta contraste sem colocar caixa branca atrás da imagem.
- Menu mobile deve usar a mesma logo sem texto.

FOOTER — LOGO COMPLETA, NÃO MODIFICAR
- Mantenha no footer a logo completa atual:
  /images/the-cross/logo-the-cross.webp
- Essa versão tem pistola, cruz e texto “THE CROSS / Pinturas e Acabamentos”.
- Não troque pela logo sem texto, não recorte o texto e não redesenhe a marca.
- Apenas ajuste tamanho, alinhamento e contraste do bloco do footer se necessário para a logo completa ficar profissional, sem quadrado branco perdido e sem ficar minúscula.
- Se o fundo do footer for escuro, trate a apresentação com um bloco claro elegante ou fundo compatível, preservando a logo completa legível.

LIMITES
- Não altere serviços, textos comerciais, hero, fotos ou estrutura da página nesta etapa, salvo o necessário para header, favicon e apresentação da logo no footer.
- Não commite NFTs-CodeBoost--main; ela continua local e ignorada.
- Não force push.
- Não apague as imagens novas da pasta public/images/the-cross/logo.

VALIDAÇÃO
- Rode lint e build.
- Confira desktop 1440px e mobile 390px.
- Verifique: aba do navegador com favicon somente cruz; header com pistola + cruz sem texto e sem fundo branco; footer com logo completa pistola + cruz + texto.
- Faça commit somente dessa atualização e push para origin main.
- Entregue resumo com arquivos alterados, onde o favicon foi configurado e hash do commit.
```
