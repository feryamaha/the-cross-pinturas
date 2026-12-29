// Número oficial de WhatsApp da THE CROSS.
// TODO(Fernando): preencher com o número real (somente dígitos, com DDI+DDD, ex.: "5514999999999").
// Enquanto estiver vazio, todos os CTAs de WhatsApp rolam para a seção #orcamento.
export const WHATSAPP_NUMBER = "";

const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da THE CROSS — Pinturas e Acabamentos e gostaria de pedir um orçamento.";

export function getWhatsAppUrl(message = DEFAULT_MESSAGE) {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
