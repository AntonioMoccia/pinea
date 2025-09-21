import { Menu } from "lucide-react";
import { useResponsive } from "../hooks/use-responsive";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { X } from "lucide-react";
import { useRef } from "react";

function Navbar() {
  const NavItems = ["Home", "Identity", "Terroir", "Club"];
  const { isMobile } = useResponsive();

  const [isOpen, setIsOpen] = useState(false);

  const navContentRef = useRef(null);
  const navItemsRef = useRef([]);
  const headerRef = useRef()
  const tl = useRef(null);

  useGSAP(() => {
    tl.current = gsap
      .timeline({ paused: true })
      .to(navContentRef.current, {
        x: 0,
        duration: 1,
      })
      .to(navItemsRef.current, {
        y: 0,
        stagger: 0.1,
        duration: 0.5,
      })
      .to(
        navItemsRef.current,
        {
          opacity: 1,
          stagger: 0.1,
        },
        "-0.5"
      );
  }, []);

  useGSAP(() => {
    gsap.to("#pinea-logo", {
      top: "50%",
      scale: 1,
      scrollTrigger: {
        trigger: "#hero", // elemento di riferimento
        start: "top top", // quando il top di #hero raggiunge il top del viewport
        end: "bottom top", // quando il bottom di #hero raggiunge il top del viewport
        scrub: true, // animazione segue lo scroll
        markers: true, // per debug
      },
    });
    gsap.to(headerRef.current, {
      backgroundColor:"#2B2B2B",
      scrollTrigger: {
        trigger: "#hero", // elemento di riferimento
        start: "top top", // quando il top di #hero raggiunge il top del viewport
        end: "bottom top", // quando il bottom di #hero raggiunge il top del viewport
        scrub: true, // animazione segue lo scroll
        markers: true, // per debug
      },
    });
  });

  useEffect(() => {
    if (isOpen === undefined) return;

    if (isOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isOpen]);

  const handleOpenMenu = () => {
    setIsOpen(true);
  };
  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  return (
    <header ref={headerRef} className=" bg-transparent fixed w-full z-10 ">
      <nav className="w-full px-4 py-5 flex justify-between items-center relative">
        <button
          onClick={handleOpenMenu}
          className={cn(
            "flex gap-2  px-6 py-3 rounded-4xl text-white border-white cursor-pointer",
            isMobile ? "border-0" : "border-2"
          )}
        >
          <Menu className=" font-extralight text-2xl " />
          {isMobile ? "" : "Menu"}
        </button>
        <div
          ref={navContentRef}
          className="absolute h-screen flex justify-center bg-[#E7E3E1] top-0 left-0 translate-x-[-100%] w-full md:w-[80%]"
        >
          <div className="h-full  flex flex-col justify-center items-start md:px-48 gap-4 w-[80%] ">
            {NavItems.map((menuItem, index) => {
              return (
                <a herf="#" key={`${menuItem}-${index}`}>
                  <div className=" overflow-hidden py-2">
                    <div
                      ref={(el) => (navItemsRef.current[index] = el)}
                      className=" text-[42px] md:text-8xl translate-y-[150%] opacity-0"
                    >
                      {menuItem}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
          <button
            onClick={handleCloseMenu}
            className="absolute hover:rotate-90 transition-all duration-150 right-6 top-6 cursor-pointer"
          >
            <X className=" font-extralight" size={30} />
          </button>
        </div>

        <div
          id="pinea-logo"
          className=" -z-10 absolute left-[50%] w-full max-w-screen h-full flex justify-center items-center translate-x-[-50%] translate-y-[-50%] top-[50vh] scale-[3]  "
        >
          <img className=" w-[150] z-1 h-[20px]" src="/media/logo.svg" />
        </div>

        <button className="hidden md:flex gap-2  px-6 py-3 rounded-4xl text-white border-white border-2 items-center justify-center">
          <div className=" w-[20px] h-[1px] bg-white" />
          Button
        </button>
      </nav>
    </header>
  );
}

export default Navbar;

/**
   *bg-[rgb(43,43,43)] 
    top-[50vh] scale-[3]
   top-[50%]
    */
