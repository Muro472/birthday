"use client";

import { IParallax, Parallax, ParallaxLayer } from "@react-spring/parallax";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import subjectImage from "../assets/sasha_bottom.png";
import ukraine from "../assets/download.png";
import confeti from "../assets/confeti.png";
import shashaimage from "../assets/shashaimage.png";
import fuck from "../assets/fuck.png";

export default function HorizontalParallaxFull() {
  const ref = useRef<IParallax | null>(null);

  // Use the onScroll prop of the Parallax component
  const handleScroll = () => {
    if (ref.current) {
      console.log(ref.current.current);
    }
  };

  const playAmogusSound = () => {
    const audio = new Audio("/amogus.wav");
    audio.play();
    setIsSashaVisible(false);
  };

  const [isSashaVisible, setIsSashaVisible] = useState(true);

  return (
    <>
      <div>
        <Image
          src={confeti}
          width={500}
          height={500}
          alt="Picture of the author"
          className="absolute top-0 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none select-none"
        />

        <Image
          src={subjectImage}
          onClick={playAmogusSound}
          width={500}
          height={500}
          alt="Picture of the author"
          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 z-10 transition-opacity duration-5000 ${
            !isSashaVisible ? "opacity-0" : "opacity-100"
          }`}
        />

        <Parallax pages={3} ref={ref} onScroll={handleScroll}>
          <ParallaxLayer offset={0} speed={0.2} style={{}}>
            <div className="flex flex-col items-center justify-center [height:50vh] text-4xl font-bold text-white">
              <div>У Саши день народження</div>
              <div>Їй виповнюється 19 років</div>
              <div>УРААААААААА</div>
            </div>
          </ParallaxLayer>

          <ParallaxLayer offset={0.5} speed={2.5}>
            <Image
              src={ukraine}
              width={500}
              height={500}
              alt="Picture of the author"
            />
          </ParallaxLayer>

          <ParallaxLayer
            offset={1}
            speed={0.5}
            sticky={{ start: 0.9, end: 1.5 }}
          >
            <div className="flex items-center justify-center h-full w-full">
              <Image
                src={shashaimage}
                width={200}
                height={200}
                alt="Picture of the author"
                className="pointer-events-none select-none"
              />
            </div>
          </ParallaxLayer>

          <ParallaxLayer offset={1.7} speed={5}>
            <div className="w-full text-center">ти дуже гарна</div>
          </ParallaxLayer>

          <ParallaxLayer offset={1.6} speed={4}>
            <div className="w-full text-center">класна</div>
          </ParallaxLayer>

          <ParallaxLayer offset={1.7} speed={6}>
            <div className="w-full text-center">розумна</div>
          </ParallaxLayer>

          <ParallaxLayer offset={2.5} speed={1}>
            <div className="w-full text-center text-4xl">Я тебе люблю</div>
            <Image
              src={fuck}
              width={500}
              height={500}
              alt="Picture of the author"
              className="pointer-events-none select-none "
            />
          </ParallaxLayer>
        </Parallax>
      </div>
    </>
  );
}
