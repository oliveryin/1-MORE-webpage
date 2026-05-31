import { MessageCircle, Navigation, Phone } from "lucide-react";
import { contactLinks } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";

export function CTASection() {
  return (
    <section className="bg-red-600 py-14 text-white">
      <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/75">Trial Session</p>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
            先来一节体验课，让身体给答案。
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/82">
            预约时可说明你的训练目标、运动基础和可到店时间，我们会帮你匹配适合的课程入口。
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink className="bg-neutral-950 hover:bg-neutral-900" href={contactLinks.wechat}>
            <MessageCircle size={17} />
            微信预约
          </ButtonLink>
          <ButtonLink className="border-neutral-950 text-neutral-950 hover:bg-white" href={contactLinks.phone} variant="ghost">
            <Phone size={17} />
            电话咨询
          </ButtonLink>
          <ButtonLink className="border-neutral-950 text-neutral-950 hover:bg-white" href={contactLinks.map} variant="ghost" external>
            <Navigation size={17} />
            查看地图
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
