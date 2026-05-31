import { BadgeCheck, CalendarClock, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { contactLinks } from "@/data/site";

export const metadata = {
  title: "会员与体验"
};

const plans = [
  {
    title: "首次体验",
    desc: "适合想了解场馆、课程强度和教练风格的新会员。",
    points: ["目标沟通", "课程推荐", "动作基础观察"]
  },
  {
    title: "团课会员",
    desc: "适合每周稳定训练，想在社群氛围里持续进步的人。",
    points: ["CrossFit / HYROX", "瑜伽普拉提", "馆内活动权益"]
  },
  {
    title: "私教 / 小班",
    desc: "适合目标明确、需要个性化计划或动作细节反馈的人。",
    points: ["阶段评估", "训练计划", "进度追踪"]
  }
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="会员与体验"
        description="先从一次体验开始，了解自己的身体基础、训练偏好和适合的课程路径。"
        image="/images/venue/venue-02.webp"
      />
      <section className="bg-neutral-950 py-16">
        <Container>
          <SectionHeading
            eyebrow="Options"
            title="灵活选择训练方式"
            description="会员方案建议到店或微信沟通后确认，页面预留后续价格、权益和活动库存位置。"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article className="rounded-sm border border-white/10 bg-neutral-900 p-7" key={plan.title}>
                <Sparkles className="text-red-500" size={26} />
                <h3 className="mt-6 text-2xl font-black text-white">{plan.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-300">{plan.desc}</p>
                <div className="mt-6 space-y-3">
                  {plan.points.map((point) => (
                    <p className="flex items-center gap-3 text-sm text-neutral-300" key={point}>
                      <BadgeCheck className="text-red-500" size={17} />
                      {point}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-neutral-900 py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <CalendarClock className="text-red-500" size={32} />
            <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">预约前可以先告诉我们三件事</h2>
            <p className="mt-5 max-w-2xl text-neutral-300">
              你的运动基础、近期目标、方便到店时间。教练会根据这些信息建议第一节课从哪里开始。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={contactLinks.wechat}>微信预约位</ButtonLink>
            <ButtonLink href={contactLinks.pdf} variant="ghost" external>
              查看门店介绍
            </ButtonLink>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
