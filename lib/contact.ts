export const CONTACT_EMAIL = "hipnospark@gmail.com";

export function emailLink(subject: string, message: string) {
  const body = message.replace(/\r?\n/g, "\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
