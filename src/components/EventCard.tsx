import Image from "next/image";
import { CalendarDays } from "lucide-react";
import type { EventItem } from "@/types/content";

type EventCardProps = {
  event: EventItem;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="grid overflow-hidden rounded-sm border border-white/10 bg-neutral-900 md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative min-h-72 bg-neutral-800">
        <Image
          alt={event.title}
          className="h-full w-full object-cover"
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          src={event.image}
        />
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
          <span>{event.type}</span>
          <span className="flex items-center gap-2 text-neutral-400">
            <CalendarDays size={15} />
            {event.date}
          </span>
        </div>
        <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl">{event.title}</h3>
        <p className="mt-4 text-sm leading-7 text-neutral-300">{event.summary}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {event.highlights.map((item) => (
            <div className="border-l-2 border-red-600 pl-3 text-sm text-neutral-300" key={item}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
