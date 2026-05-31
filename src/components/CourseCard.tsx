import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/types/content";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group overflow-hidden rounded-sm border border-white/10 bg-neutral-900">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-800">
        <Image
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={course.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 to-transparent" />
        <p className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-[0.22em] text-red-400">
          {course.eyebrow}
        </p>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-black text-white">{course.title}</h3>
          <ArrowRight className="mt-1 shrink-0 text-red-500 transition group-hover:translate-x-1" size={18} />
        </div>
        <p className="mt-4 text-sm leading-6 text-neutral-300">{course.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {course.focus.slice(0, 3).map((item) => (
            <span className="rounded-sm bg-white/7 px-2.5 py-1 text-xs text-neutral-300" key={item}>
              {item}
            </span>
          ))}
        </div>
        <Link className="mt-5 inline-flex text-sm font-semibold text-red-400 hover:text-red-300" href="/classes">
          查看课程详情
        </Link>
      </div>
    </article>
  );
}
