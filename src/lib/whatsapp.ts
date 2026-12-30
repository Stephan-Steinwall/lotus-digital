import { site } from "@/content/site";

/** Opens a chat with the studio, with the message already written. The visitor presses send. */
export function whatsappLink(lines: [label: string, value: string | undefined][] = []): string {
  const text = lines
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => (label ? `${label}: ${value!.trim()}` : value!.trim()))
    .join("\n");
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
