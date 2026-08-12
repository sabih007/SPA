import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";
import { CinematicLoader } from "./Loader";

export function SiteLayout({ children, transparentHeader = false }: { children: ReactNode; transparentHeader?: boolean }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CinematicLoader />
      <Header />
      <main className={transparentHeader ? "" : "pt-20"}>{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
