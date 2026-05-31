import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, contactLinks, navItems } from "@/data/site";
import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <p className="text-2xl font-black">{brand.name}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-400">{brand.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="footer-action" href={contactLinks.wechat}>
              <MessageCircle size={16} />
              微信预约位
            </a>
            <a className="footer-action" href={contactLinks.phone}>
              <Phone size={16} />
              电话占位
            </a>
            <a className="footer-action" href={contactLinks.map} target="_blank" rel="noreferrer">
              <MapPin size={16} />
              地图链接
            </a>
          </div>
        </div>
        <div>
          <p className="footer-title">页面</p>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link className="text-sm text-neutral-400 transition hover:text-white" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="footer-title">营业信息</p>
          <div className="mt-4 space-y-4 text-sm leading-6 text-neutral-400">
            <p className="flex gap-3">
              <MapPin className="mt-1 shrink-0 text-red-500" size={16} />
              {brand.location}
            </p>
            <p className="flex gap-3">
              <Clock className="mt-1 shrink-0 text-red-500" size={16} />
              工作日与周末课程时段可在预约后确认
            </p>
          </div>
        </div>
      </Container>
      <Container className="border-t border-white/10 py-5 text-xs text-neutral-500">
        © 2026 {brand.name}. Built for Netlify and Vercel.
      </Container>
    </footer>
  );
}
