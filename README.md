# THE CROSS — Pinturas e Acabamentos

Landing page da THE CROSS, empresa de pintura residencial e comercial em Marília/SP e região.

> O maior pintor do mundo está pintando a sua casa.
>
> A cruz é o pincel do Autor.

Projeto Next.js 15 + React 19 + Tailwind CSS 3, refatorado a partir da codebase base do CodeBoost (mantida localmente em `NFTs-CodeBoost--main/`, ignorada pelo git).

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Validação

```bash
npm run lint
npm run build
```

## Assets autorizados

As imagens em `public/images/the-cross/` incluem a logo aprovada e fotos finais autorizadas de portão branco entregue. Imagens ilustrativas são identificadas como ilustrativas e não como trabalhos executados.

## Pendências

- Número oficial de WhatsApp: configurar `WHATSAPP_NUMBER` em `src/lib/constants.js` (enquanto vazio, os CTAs rolam para a seção de orçamento).
- Confirmar garantia, formas de pagamento e raio de atendimento (marcados como `TODO(Fernando)` no código).
