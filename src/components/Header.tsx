import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, contactLinks, navItems } from "@/data/site";
import { Container } from "@/components/Container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/88 backdrop-blur-xl">
      <Container className="flex min-h-16 items-center justify-between gap-4 py-3">
        <Link className="flex items-center gap-3" href="/" aria-label="顽魔健身首页">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-sm bg-neutral-900">
            <Image alt="顽魔健身 Logo" height={34} src={brand.logo} width={34} priority />
          </span>
          <span className="leading-none">
            <span className="block text-sm font-black text-white">{brand.name}</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              1-More Shenzhen Bay
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navItems.map((item) => (
            <Link
              className="rounded-sm px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-white/5 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            className="hidden h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-neutral-300 transition hover:border-red-500 hover:text-white sm:flex"
            href={contactLinks.map}
            target="_blank"
            rel="noreferrer"
            aria-label="查看地图位置"
          >
            <MapPin size={18} />
          </a>
          <a
            className="hidden h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-neutral-300 transition hover:border-red-500 hover:text-white sm:flex"
            href={contactLinks.phone}
            aria-label="电话预约"
          >
            <Phone size={18} />
          </a>
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-500"
            href="/contact"
          >
            <MessageCircle size={17} />
            预约体验
          </Link>
        </div>
      </Container>
      <div className="border-t border-white/10 lg:hidden">
        <Container className="flex gap-1 overflow-x-auto py-2">
          {navItems.map((item) => (
            <Link
              className="whitespace-nowrap rounded-sm px-3 py-2 text-xs font-semibold text-neutral-300"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
