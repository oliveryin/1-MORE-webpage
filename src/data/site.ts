import type { NavItem } from "@/types/content";

export const brand = {
  name: "顽魔健身",
  city: "深圳后海",
  location: "深圳后海 / 深湾片区",
  tagline: "把训练变成你生活里的高能时刻",
  description:
    "顽魔健身是一家面向城市运动人群的综合体能训练场馆，融合 CrossFit、HYROX、力量训练、普拉提、瑜伽与运动表现提升课程。",
  logo: "/images/brand/logo.png"
};

export const navItems: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "课程", href: "/classes" },
  { label: "教练", href: "/coaches" },
  { label: "活动", href: "/events" },
  { label: "会员体验", href: "/membership" },
  { label: "联系预约", href: "/contact" }
];

export const contactLinks = {
  wechat: "#wechat-booking",
  phone: "tel:+860000000000",
  map: "https://map.baidu.com/search/深圳后海 顽魔健身",
  pdf: "/1more-shenwan-intro.pdf"
};

export const venueImages = [
  "/images/venue/venue-01.webp",
  "/images/venue/venue-02.webp",
  "/images/venue/venue-03.webp",
  "/images/venue/venue-04.webp",
  "/images/venue/venue-05.webp",
  "/images/venue/venue-06.webp",
  "/images/venue/venue-07.webp",
  "/images/venue/venue-08.webp"
];

export const reasons = [
  {
    title: "后海工作圈触手可达",
    text: "服务深圳湾、后海与科技金融办公人群，训练可以自然接入工作日节奏。"
  },
  {
    title: "课程体系覆盖完整",
    text: "从 CrossFit 入门、HYROX 备赛到力量基础、瑜伽普拉提与恢复训练，路径清晰。"
  },
  {
    title: "教练陪你建立动作质量",
    text: "重视动作模式、进阶退阶和训练记录，让新手也能稳步建立运动能力。"
  },
  {
    title: "真实的社群氛围",
    text: "馆内赛、挑战赛、训练营和企业活动，把训练从一节课延展成长期关系。"
  },
  {
    title: "从体验到进阶",
    text: "体验课、基础课、小班课、训练营和比赛准备，适合不同阶段持续升级。"
  }
];

export const audiences = [
  "刚开始系统训练的新手",
  "希望减脂塑形的城市白领",
  "想提升跑跳举推拉能力的人",
  "准备 HYROX、CrossFit 或耐力赛事的人",
  "久坐、压力高、需要恢复体态的人"
];
