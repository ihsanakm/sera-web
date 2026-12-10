import { CommentIcon } from "@/components/icons";
import { store } from "@/lib/store";
import s from "./shell.module.css";

/** Floating chat button; only shown once a WhatsApp number is set in lib/store.ts. */
export function WhatsAppButton() {
  if (!store.contact.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${store.contact.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className={s.waFloat}
      data-wa
      aria-label="Chat with us on WhatsApp"
    >
      <CommentIcon size={22} />
    </a>
  );
}
