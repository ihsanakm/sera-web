import { modernFonts } from "@/lib/fonts";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileMenu } from "./MobileMenu";
import { SearchDialog } from "./SearchDialog";
import { StoreProvider } from "./StoreProvider";
import { WhatsAppButton } from "./WhatsAppButton";
import s from "./shell.module.css";

/** Fonts, colour tokens, header, footer, bag drawer, search and menu for every store page. */
export function StoreShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <div className={`${modernFonts} ${s.root}`}>
        <a href="#main" className={s.skip}>
          Skip to content
        </a>
        <Header />
        <main id="main" className={s.main}>
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <SearchDialog />
        <MobileMenu />
        <WhatsAppButton />
      </div>
    </StoreProvider>
  );
}
