import { EventCard } from "@/components/EventCard";
import { CTASection } from "@/components/CTASection";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { events } from "@/data/events";

export const metadata = {
  title: "活动与训练营"
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Camps"
        title="活动与训练营"
        description="HYROX 备赛、馆内挑战赛、城市训练计划和企业定制活动，让训练拥有更具体的目标。"
        image="/images/venue/venue-15.webp"
      />
      <section className="bg-neutral-950 py-16">
        <Container>
          <SectionHeading
            eyebrow="Upcoming"
            title="近期与常设活动"
            description="具体时间以场馆发布和预约沟通为准，以下内容均可作为后续更新的数据入口。"
          />
          <div className="grid gap-5">
            {events.map((event) => (
              <EventCard event={event} key={event.slug} />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
