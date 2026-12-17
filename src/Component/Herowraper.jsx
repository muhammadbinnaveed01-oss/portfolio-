import Hero from "./hero";
import MobileHero from "./MobileHero";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function HeroWrapper() {
  // CSS shows the correct prerendered layout before hydration.
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const isMobile = useMediaQuery("(width < 768px)");

  return (
    <>
      <h1 className="sr-only">Muhammad Bin Naveed — Full Stack MERN Developer &amp; AI SEO Specialist</h1>
      <div className="md:hidden">{!isDesktop && <MobileHero />}</div>
      <div className="hidden md:block">{!isMobile && <Hero active={isDesktop} />}</div>
    </>
  );
}
