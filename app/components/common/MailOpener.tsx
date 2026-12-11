"use client";
import { useEffect } from "react";

// On computers a mailto link often does nothing, so open Gmail's compose window instead.
// Phones keep mailto, which opens their mail app.
export default function MailOpener() {
  useEffect(() => {
    const open = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="mailto:"]');
      if (!link || !window.matchMedia("(pointer: fine)").matches) return;
      e.preventDefault();
      const [to, query = ""] = link.getAttribute("href")!.slice(7).split("?");
      const q = new URLSearchParams(query);
      const url = new URLSearchParams({ view: "cm", fs: "1", to, su: q.get("subject") ?? "", body: q.get("body") ?? "" });
      window.open("https://mail.google.com/mail/?" + url, "_blank", "noopener");
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  return null;
}
