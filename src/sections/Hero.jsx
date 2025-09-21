import React from "react";

function Hero() {
  return (
    <>
      <section id="hero" className="p-0 max-w-screen overflow-hidden ">
        <video
          className="  w-full h-screen max-h-screen object-cover"
          data-speed="0.5"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/media/hero_video.mp4" />
        </video>
      </section>
      <figure data-speed="1.2" className=" bg-transparent mt-[-200px] relative w-full flex justify-center items-center">
        <img  src="/media/arrow-hero-gray.svg" />
      </figure>
    </>
  );
}

export default Hero;
