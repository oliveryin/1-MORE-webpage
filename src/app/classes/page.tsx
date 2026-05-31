import { CheckCircle2 } from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { CTASection } from "@/components/CTASection";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { courses } from "@/data/courses";

export const metadata = {
  title: "课程介绍"
};

export default function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Training System"
        title="课程介绍"
        description="CrossFit、HYROX、力量基础、普拉提、瑜伽和私教训练共同组成顽魔的综合训练体系。"
        image="/images/venue/venue-10.webp"
      />
      <section className="bg-neutral-950 py-16">
        <Container>
          <SectionHeading
            eyebrow="All Classes"
            title="找到你的训练入口"
            description="每门课程都可以独立开始，也可以组合成阶段计划。体验课后可由教练建议适合的进阶路径。"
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
          <SectionHeading eyebrow="Path" title="建议进阶路径" />
          <div className="grid gap-4 md:grid-cols-4">
            {["体验评估", "基础动作", "专项课程", "训练营 / 比赛"].map((step, index) => (
              <article className="rounded-sm border border-white/10 bg-neutral-950 p-6" key={step}>
                <CheckCircle2 className="text-red-500" size={24} />
                <p className="mt-6 text-sm font-black text-red-500">STEP {index + 1}</p>
                <h3 className="mt-3 text-xl font-black text-white">{step}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
