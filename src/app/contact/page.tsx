import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { brand, contactLinks } from "@/data/site";

export const metadata = {
  title: "联系与预约"
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="联系与预约"
        description="把你的训练目标告诉我们。第一次来，可以从体验课、基础课或场馆参观开始。"
        image="/images/venue/venue-01.webp"
      />
      <section className="bg-neutral-950 py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div id="wechat-booking">
            <SectionHeading eyebrow="Book" title="预留预约入口" />
            <div className="grid gap-3">
              <ButtonLink href={contactLinks.wechat}>
                <MessageCircle size={17} />
                微信预约位
              </ButtonLink>
              <ButtonLink href={contactLinks.phone} variant="ghost">
                <Phone size={17} />
                电话链接占位
              </ButtonLink>
              <ButtonLink href={contactLinks.map} variant="ghost" external>
                <Navigation size={17} />
                地图链接占位
              </ButtonLink>
            </div>
            <div className="mt-8 rounded-sm border border-white/10 bg-neutral-900 p-6">
              <p className="flex gap-3 text-sm leading-7 text-neutral-300">
                <MapPin className="mt-1 shrink-0 text-red-500" size={18} />
                {brand.location}
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400">
                后续可以在 <code className="text-neutral-200">src/data/site.ts</code> 中替换真实微信、电话与地图链接。
              </p>
            </div>
          </div>
          <form
            className="rounded-sm border border-white/10 bg-neutral-900 p-6 sm:p-8"
            data-netlify="true"
            id="contact-form"
            method="post"
            name="trial-booking"
          >
            <input name="form-name" type="hidden" value="trial-booking" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-neutral-200">
                姓名
                <input className="min-h-12 rounded-sm border border-white/10 bg-neutral-950 px-4 text-white outline-none transition focus:border-red-500" name="name" placeholder="你的称呼" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-neutral-200">
                手机 / 微信
                <input className="min-h-12 rounded-sm border border-white/10 bg-neutral-950 px-4 text-white outline-none transition focus:border-red-500" name="contact" placeholder="方便联系的方式" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-neutral-200">
                训练目标
                <select className="min-h-12 rounded-sm border border-white/10 bg-neutral-950 px-4 text-white outline-none transition focus:border-red-500" name="goal">
                  <option>减脂塑形</option>
                  <option>力量基础</option>
                  <option>HYROX 备赛</option>
                  <option>普拉提 / 瑜伽</option>
                  <option>先体验看看</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-neutral-200">
                方便时间
                <input className="min-h-12 rounded-sm border border-white/10 bg-neutral-950 px-4 text-white outline-none transition focus:border-red-500" name="time" placeholder="如：工作日晚 7 点后" />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-neutral-200">
              备注
              <textarea className="min-h-32 rounded-sm border border-white/10 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-red-500" name="message" placeholder="可以简单说说运动基础、伤病史或想体验的课程" />
            </label>
            <button
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-sm bg-red-600 px-6 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-red-500"
              type="submit"
            >
              提交预约信息
            </button>
          </form>
        </Container>
      </section>
    </>
  );
}
