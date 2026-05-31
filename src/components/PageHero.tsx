import Image from "next/image";
import { Container } from "@/components/Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[52svh] overflow-hidden bg-neutral-950 py-24 text-white">
      <Image
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-42"
        fill
        priority
        sizes="100vw"
        src={image}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,0.95),rgba(10,10,10,0.68),rgba(10,10,10,0.25))]" />
      <Container>
        <div className="max-w-3xl pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-black leading-none text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200">{description}</p>
        </div>
      </Container>
    </section>
  );
}
