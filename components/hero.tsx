"use client";

import Image from "next/image";
import Dither from "@/components/Dither";

const Hero = () => {
  return (
    <section className="relative h-screen w-screen overflow-hidden bg-background pb-24 pt-12">
      <div className="absolute inset-0">
        <Dither
          waveColor={[0.5, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
      </div>

      <div className="container relative z-10 flex h-full flex-col justify-between px-5 xl:px-20">
        <Image
          src="./starthack.svg"
          alt=""
          width={80}
          height={80}
          className="size-20"
          priority
        />
        <div className="flex items-end justify-between">
          <div className="flex w-full flex-col gap-8 md:w-2/3">
            <h1 className="relative h-16 w-full max-w-xl md:h-24">
              <Image
                src="/starthack-fulltext.svg"
                alt="starthack"
                fill
                priority
                className="object-contain object-left"
              />
            </h1>
            <p className="text-white text-xl md:text-2xl">
              We build developer-first products, push AI innovation, and invest in open source and developer wellness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero };
