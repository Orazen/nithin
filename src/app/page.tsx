import { Hero } from "@/components/Hero";
import { PortfolioSections } from "@/components/Sections";
import { Smooth, FixedNav } from "@/components/Smooth";
import { Selection } from "@/components/Selection";

export default function Page() {
  return (
    <>
      <Smooth />
      <FixedNav />
      <main id="top">
        <Hero />
        <PortfolioSections />
      </main>
      <Selection />
    </>
  );
}
