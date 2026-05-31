import { CoachCard } from "@/components/CoachCard";
import { CTASection } from "@/components/CTASection";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { coaches } from "@/data/coaches";

export const metadata = {
  title: "教练团队"
};

export default function CoachesPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaching Team"
        title="教练团队"
        description="不只是带你流汗，更要让你理解动作、建立能力，并在每个阶段知道下一步怎么练。"
        image="/images/venue/venue-05.webp"
      />
      <section className="bg-neutral-950 py-16">
        <Container>
          <SectionHeading
            eyebrow="Coaches"
            title="不同专项，同一个训练标准"
            description="综合体能、HYROX、力量、瑜伽、普拉提和私教共同覆盖城市运动人群的核心需求。"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {coaches.map((coach) => (
              <CoachCard coach={coach} key={coach.name} />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
