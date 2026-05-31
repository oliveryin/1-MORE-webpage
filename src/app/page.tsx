import Image from "next/image";
import { Activity, Dumbbell, MapPin, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { CourseCard } from "@/components/CourseCard";
import { CTASection } from "@/components/CTASection";
import { EventCard } from "@/components/EventCard";
import { SectionHeading } from "@/components/SectionHeading";
import { audiences, brand, contactLinks, reasons, venueImages } from "@/data/site";
import { courses } from "@/data/courses";
import { events } from "@/data/events";

const homeFeatures = [
  {
    title: "位置",
    text: "深圳后海办公圈，适合下班后训练。",
    Icon: MapPin
  },
  {
    title: "课程",
    text: "团课、小班、私教、训练营灵活组合。",
    Icon: Dumbbell
  },
  {
    title: "社群",
    text: "挑战赛、露台活动、企业训练和赛事文化。",
    Icon: UsersRound
  },
  {
    title: "进阶",
    text: "从基础动作到运动表现与赛事准备。",
    Icon: Activity
  }
];

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[82svh] overflow-hidden bg-neutral-950 text-white">
        <Image
          alt="顽魔健身训练空间"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fill
          priority
          sizes="100vw"
          src="/images/venue/venue-09.webp"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,0.96),rgba(10,10,10,0.72),rgba(10,10,10,0.28))]" />
        <Container className="flex min-h-[82svh] items-center py-16">
          <div className="max-w-4xl pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-red-500">
              CrossFit / HYROX / Strength / Pilates / Yoga
            </p>
            <h1 className="mt-6 text-5xl font-black leading-none text-white sm:text-7xl lg:text-8xl">
              顽强训练，
              <span className="block text-red-500">不止一面。</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200 sm:text-xl">
              {brand.city}综合体能训练场馆，为写字楼白领、金融科技从业者和城市运动爱好者打造可持续进阶的训练生活。
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">预约体验课</ButtonLink>
              <ButtonLink href="/classes" variant="ghost">
                查看课程
              </ButtonLink>
            </div>
            <div className="mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["2000m²", "综合运动空间"],
                ["8", "功能训练区域"],
                ["2018", "品牌成立"],
                ["社群", "赛事与训练营"]
              ].map(([value, label]) => (
                <div className="border-l border-red-600 bg-neutral-950/38 px-4 py-3 backdrop-blur" key={label}>
                  <p className="text-2xl font-black">{value}</p>
                  <p className="mt-1 text-xs text-neutral-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-neutral-950 py-16">
        <Container>
          <SectionHeading
            eyebrow="Classes"
            title="课程不是堆项目，是一条能持续升级的训练路径。"
            description="从新手基础到比赛准备，从力量到恢复，顽魔把不同训练方式放进同一个系统里。"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <CourseCard course={course} key={course.slug} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-neutral-900 py-16">
        <Container>
          <SectionHeading
            eyebrow="Why 1-More"
            title="为什么选择顽魔"
            description="专业训练、真实场馆、稳定社群和清晰进阶，让运动从冲动消费变成生活能力。"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {reasons.map((reason, index) => (
              <article className="rounded-sm border border-white/10 bg-neutral-950 p-5" key={reason.title}>
                <p className="text-sm font-black text-red-500">0{index + 1}</p>
                <h3 className="mt-5 text-lg font-black text-white">{reason.title}</h3>
                <p className="mt-4 text-sm leading-6 text-neutral-400">{reason.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-neutral-950 py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="For You"
              title="适合真正想动起来的人"
              description="不必先成为运动员。你只需要一个清楚、专业、有氛围的入口。"
            />
            <div className="grid gap-3">
              {audiences.map((item) => (
                <div className="flex items-center gap-3 border-b border-white/10 py-3 text-neutral-200" key={item}>
                  <span className="h-2 w-2 shrink-0 bg-red-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {venueImages.slice(0, 4).map((image, index) => (
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-neutral-800" key={image}>
                <Image
                  alt={`顽魔场馆照片 ${index + 1}`}
                  className="h-full w-full object-cover"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  src={image}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-neutral-900 py-16">
        <Container>
          <SectionHeading
            eyebrow="Events"
            title="赛事、挑战赛和训练营，让训练有下一站。"
            description="顽魔从场馆社群出发，持续组织 HYROX 备赛、馆内挑战、企业团建和主题训练营。"
          />
          <div className="grid gap-5">
            {events.slice(0, 3).map((event) => (
              <EventCard event={event} key={event.slug} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-neutral-950 py-16">
        <Container className="grid gap-6 md:grid-cols-3">
          {homeFeatures.map(({ title, text, Icon }) => (
            <article className="rounded-sm border border-white/10 bg-neutral-900 p-6" key={title}>
              <Icon className="text-red-500" size={26} />
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">{text}</p>
            </article>
          ))}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
