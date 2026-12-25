"use client";

import { useEffect } from "react";
import { site } from "@/content/site";
import { trackContact, type ContactEvent } from "@/lib/contact-events";

function contactEventOf(link: HTMLAnchorElement): ContactEvent | null {
  if (link.hostname === "wa.me") return "whatsapp";
  if (link.protocol === "tel:") return "call";
  if (link.protocol === "mailto:") return "email";
  if (link.origin === window.location.origin && link.pathname === site.cv) return "cv";
  return null;
}

/**
 * Counts clicks on WhatsApp, phone, email and CV links anywhere on the site with
 * one listener, so new links are counted without extra code. The form reports
 * itself once a message is really sent.
 */
export function ContactTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const contactEvent = link ? contactEventOf(link) : null;
      if (contactEvent) trackContact(contactEvent);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
