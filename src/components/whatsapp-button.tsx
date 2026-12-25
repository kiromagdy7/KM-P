import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Floating WhatsApp shortcut, on every page and screen size: chat is the fastest way to reach out. */
export function WhatsAppButton({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <aside aria-label={t.contact.bandLabel}>
      <a
        href={whatsappUrl(t.site.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.actions.chatOnWhatsapp}
        className="press fixed end-4 bottom-4 z-30 grid size-13 animate-rise place-items-center rounded-full bg-ink text-paper shadow-[0_6px_24px_rgba(0,0,0,0.22)] [animation-delay:1s] hover:bg-accent-solid hover:text-white lg:end-6 lg:bottom-6"
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </aside>
  );
}
