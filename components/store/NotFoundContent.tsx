import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import c from "./content.module.css";
import ui from "./ui.module.css";

export function NotFoundContent() {
  return (
    <div className={ui.page}>
      <div className={c.notFound}>
        <span aria-hidden className={c.bigNum}>
          404
        </span>
        <h1 className={ui.h2Display}>
          This page has <em className={ui.serif}>wandered off.</em>
        </h1>
        <p className={ui.lede}>It may have moved, or the link might be mistyped.</p>
        <div className={ui.ctaRow}>
          <Link href="/shop" className={ui.btnDark}>
            Shop all products
            <span className={ui.btnArrow}>
              <ArrowUpRight />
            </span>
          </Link>
          <Link href="/" className={ui.btnOutline}>
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
