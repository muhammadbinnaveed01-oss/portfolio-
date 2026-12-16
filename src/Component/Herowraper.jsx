import Hero from "./hero";
import MobileHero from "./MobileHero";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function HeroWrapper() {
  // Mount only the active hero so mobile never downloads the desktop frame sequence.
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return isDesktop ? <Hero /> : <MobileHero />;
}
