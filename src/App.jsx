import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import { MediaQueryProvider } from "./context/responsive";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

function App() {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 2,
      effects: true,
      normalizeScroll: true,
      smoothTouch: 0.5,
    });
  });
  return (
    <MediaQueryProvider>
      <div>
        <Navbar />
        <div id="smooth-wrapper" className="absolute w-full min-h-screen">
          <div id="smooth-content">
            <Hero />
            <div className="h-screen w-full " />
            <div className="h-screen w-full bg-blue-500" />
          </div>
        </div>
      </div>
    </MediaQueryProvider>
  );
}

export default App;
