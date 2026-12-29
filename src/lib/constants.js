// Número oficial de WhatsApp da THE CROSS.
// TODO(Fernando): preencher com o número real (somente dígitos, com DDI+DDD, ex.: "5514999999999").
// Enquanto estiver vazio, todos os CTAs de WhatsApp rolam para a seção #orcamento.
export const WHATSAPP_NUMBER = "+5514996010696";

const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da THE CROSS — Pinturas e Acabamentos e gostaria de pedir um orçamento.";

export function getWhatsAppUrl(message = DEFAULT_MESSAGE) {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
