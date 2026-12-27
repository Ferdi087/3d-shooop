import { useEffect } from "react";
import { T } from "@/lib/shop";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Guide } from "@/components/Guide";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function App() {
  // Direktlinks wie /#bricklock funktionieren, obwohl die Seite erst per JS aufgebaut wird
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a
        href="#produkte"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        {T.skip}
      </a>
      <Header />
      <main>
        <Hero />
        <Products />
        <Guide />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
