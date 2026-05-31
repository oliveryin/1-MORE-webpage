import Image from "next/image";
import type { Coach } from "@/types/content";

type CoachCardProps = {
  coach: Coach;
};

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <article className="overflow-hidden rounded-sm border border-white/10 bg-neutral-900">
      <div className="relative aspect-[4/5] bg-neutral-800">
        <Image
          alt={`${coach.name} 教练照片`}
          className="h-full w-full object-cover object-top grayscale transition duration-500 hover:grayscale-0"
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={coach.image}
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-500">{coach.title}</p>
        <h3 className="mt-3 text-2xl font-black text-white">{coach.name}</h3>
        <p className="mt-3 text-sm leading-6 text-neutral-300">{coach.bio}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {coach.specialty.map((item) => (
            <span className="rounded-sm bg-white/7 px-2.5 py-1 text-xs text-neutral-300" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
