"use client";

import { X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { easeOutSoft } from "@/components/motion";
import { useScrolledDown } from "@/components/scroll-to-top";
import { cn } from "@/components/ui";
import { whatsappUrl } from "@/content/site";
import { useI18n } from "@/i18n/provider";

/** How many times the visitor sees the whole set of messages. */
const ROUNDS = 2;
/** Milliseconds before the first round, between two rounds, and for each message. */
const FIRST_AFTER = 4000;
const BETWEEN_ROUNDS = 10_000;
const EACH_FOR = 5000;

function watchTab(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/**
 * Whether something the message must not cover is on screen: the footer and the
 * contact form, which already do its job, on phones the page heading, and up to
 * small laptops the badge on the home page portrait.
 */
function useSpaceTaken() {
  const pathname = usePathname();
  const [taken, setTaken] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setTaken(visible.size > 0);
    });
    const keepClear = ["footer", "#contact"];
    if (window.matchMedia("(width < 48rem)").matches) keepClear.push("h1");
    if (window.matchMedia("(width < 85rem)").matches) keepClear.push("[data-portrait-badge]");
    document.querySelectorAll(keepClear.join()).forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return taken;
}

/**
 * Floating WhatsApp shortcut, on every page and screen size: chat is the
 * fastest way to reach out. A few seconds after the page opens, a short message
 * slides out of it, changes a few times and goes away, then does so once more.
 * It waits while the visitor points at it or is on another tab.
 */
export function WhatsAppButton() {
  const { t } = useI18n();
  const { messages } = t.chat;
  // Each round is a wait followed by the messages, so `position` 0 is the wait.
  const roundLength = messages.length + 1;
  const lastStep = roundLength * ROUNDS;
  const [step, setStep] = useState(0);
  const position = step % roundLength;
  const [held, setHeld] = useState(false);
  const spaceTaken = useSpaceTaken();
  const besideArrow = useScrolledDown();
  const tabHidden = useSyncExternalStore(watchTab, () => document.hidden, () => false);

  const waiting = held || spaceTaken || tabHidden;
  const message = spaceTaken || step >= lastStep || position === 0 ? undefined : messages[position - 1];

  useEffect(() => {
    if (waiting || step >= lastStep) return;
    const wait = step === 0 ? FIRST_AFTER : position === 0 ? BETWEEN_ROUNDS : EACH_FOR;
    const timer = setTimeout(() => setStep(step + 1), wait);
    return () => clearTimeout(timer);
  }, [waiting, step, position, lastStep]);

  /** Closed, or the chat was opened: no more messages until the site is loaded again. */
  function finish() {
    setHeld(false);
    setStep(lastStep);
  }

  const chat = { href: whatsappUrl(t.site.whatsappMessage), target: "_blank", rel: "noopener noreferrer", onClick: finish };

  return (
    <aside aria-label={t.contact.bandLabel}>
      <AnimatePresence>
        {message ? (
          <m.div
            key="message"
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: easeOutSoft }}
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            // Right above the button. On large screens it moves over for the "back to top" arrow, which appears in that place.
            className={cn(
              "fixed end-4 bottom-20 z-30 max-w-[calc(100vw-2.75rem)] origin-bottom-right transition-[inset-inline-end] duration-300 ease-out-soft",
              "motion-reduce:transition-none lg:bottom-[5.375rem] rtl:origin-bottom-left print:hidden",
              besideArrow ? "lg:end-[5.375rem]" : "lg:end-6",
            )}
          >
            <a
              {...chat}
              className="flex items-center gap-3 rounded-2xl rounded-ee-[4px] border border-line bg-paper py-2.5 ps-3 pe-4 shadow-[0_8px_30px_rgba(0,0,0,0.16)] transition-colors duration-200 hover:border-ink dark:border-line-strong dark:bg-wash dark:hover:border-ink"
            >
              <img src="/images/kirollos-magdy-avatar.webp" alt="" width={40} height={40} className="size-10 shrink-0 rounded-full bg-line" />
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.site.name}</span>
                {/* Every message takes up the same cell, so the bubble keeps one size while they change. */}
                <span className="mt-0.5 grid text-[0.9375rem] leading-snug font-medium text-balance">
                  {messages.map((text) => (
                    <span key={text} aria-hidden className="invisible [grid-area:1/1]">
                      {text}
                    </span>
                  ))}
                  <AnimatePresence initial={false}>
                    <m.span
                      key={message}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: easeOutSoft, delay: 0.12 } }}
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
                      className="[grid-area:1/1]"
                    >
                      {message}
                    </m.span>
                  </AnimatePresence>
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={finish}
              aria-label={t.chat.close}
              // The invisible ring around it makes it easy to hit with a thumb.
              className="absolute -start-2 -top-2.5 grid size-6 place-items-center rounded-full border border-line-strong bg-paper text-muted transition-colors duration-200 before:absolute before:-inset-2.5 hover:border-ink hover:text-ink"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          </m.div>
        ) : null}
      </AnimatePresence>
      <a
        {...chat}
        aria-label={t.actions.chatOnWhatsapp}
        className={cn(
          "press fixed end-4 bottom-4 z-30 grid size-13 animate-rise place-items-center rounded-full bg-ink text-paper shadow-[0_6px_24px_rgba(0,0,0,0.22)]",
          "[animation-delay:1s] hover:bg-accent-solid hover:text-white lg:end-6 lg:bottom-6",
        )}
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </aside>
  );
}
