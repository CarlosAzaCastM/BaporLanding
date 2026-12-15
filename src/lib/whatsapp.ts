/**
 * Utilidades centralizadas para generar mensajes y enlaces oficiales de WhatsApp (BAPOR).
 */

export const DEFAULT_WHATSAPP_NUMBER = "5214492012491";

export type ContactQuoteFields = {
  nombre: string;
  correo: string;
  telefono?: string;
  servicio: string;
  mensaje: string;
};

/** Normaliza un numero de telefono dejando unicamente digitos. */
export function normalizeWhatsAppNumber(phone?: string | null): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  return digits || DEFAULT_WHATSAPP_NUMBER;
}

/** Construye un enlace oficial https://wa.me/NUMERO?text=MENSAJE correctamente codificado. */
export function buildWhatsAppUrl(phone: string | null | undefined, message: string): string {
  const number = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Genera el mensaje personalizado para cotizar un servicio especifico. */
export function buildServiceQuoteMessage(serviceTitle: string): string {
  const cleanTitle = serviceTitle.trim();
  return `Hola BAPOR, me interesa cotizar el servicio de ${cleanTitle}. ¿Podrían proporcionarme más información y una cotización?`;
}

/** Construye el enlace de WhatsApp personalizado para un servicio especifico. */
export function buildServiceQuoteUrl(
  phone: string | null | undefined,
  serviceTitle: string
): string {
  return buildWhatsAppUrl(phone, buildServiceQuoteMessage(serviceTitle));
}

/** Genera un mensaje estructurado y legible con los campos del formulario de contacto. */
export function buildContactQuoteMessage(fields: ContactQuoteFields): string {
  const nombre = fields.nombre.trim();
  const correo = fields.correo.trim();
  const telefono = (fields.telefono ?? "").trim();
  const servicio = fields.servicio.trim();
  const mensaje = fields.mensaje.trim();

  const contactLines = [
    `- Nombre o empresa: ${nombre}`,
    `- Correo electrónico: ${correo}`,
  ];

  if (telefono) {
    contactLines.push(`- Teléfono / WhatsApp: ${telefono}`);
  }

  return [
    "Hola BAPOR, deseo solicitar una cotización.",
    "",
    "*Mis datos de contacto:*",
    ...contactLines,
    "",
    "*Detalles de mi solicitud:*",
    `- Servicio de interés: ${servicio}`,
    `- Descripción:\n${mensaje}`,
    "",
    "Quedo atento a su respuesta. ¡Gracias!",
  ].join("\n");
}

/** Construye el enlace de WhatsApp con los datos validados del formulario de contacto. */
export function buildContactQuoteUrl(
  phone: string | null | undefined,
  fields: ContactQuoteFields
): string {
  return buildWhatsAppUrl(phone, buildContactQuoteMessage(fields));
}
