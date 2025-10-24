import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { CarouselDemo } from "./carousel";

export default function HeroSection() {
  return (
    <>
      <main className="">
        <section className="flex items-center justify-center">
          <CarouselDemo></CarouselDemo>
        </section>
      </main>
    </>
  );
}
