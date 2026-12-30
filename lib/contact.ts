export const CONTACT_EMAIL = "hipnospark@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/hipnospark/";

export function emailLink(subject: string, message: string) {
  const body = message.replace(/\r?\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
