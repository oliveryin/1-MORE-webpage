import type { EventItem } from "@/types/content";

export const events: EventItem[] = [
  {
    slug: "hyrox-race-camp",
    title: "HYROX 备赛训练营",
    type: "训练营",
    date: "滚动开营",
    summary:
      "围绕跑步配速、功能站点、补给策略和比赛节奏进行周期化训练，适合首次参赛和想刷新成绩的人。",
    highlights: ["分阶段体测", "专项动作打磨", "模拟赛日节奏", "社群打卡"],
    image: "/images/venue/venue-15.webp"
  },
  {
    slug: "mogao-challenge",
    title: "魔高一丈馆内挑战赛",
    type: "挑战赛",
    date: "年度活动",
    summary:
      "顽魔经典馆内综合体能赛事，以趣味与竞技结合的形式，让不同水平的会员都能站上自己的赛场。",
    highlights: ["团队协作", "趣味关卡", "综合体能", "赛后社交"],
    image: "/images/venue/venue-16.webp"
  },
  {
    slug: "office-athlete-program",
    title: "Office Athlete 城市训练计划",
    type: "主题营",
    date: "工作日晚间",
    summary:
      "面向后海办公人群的下班后训练计划，用 60 分钟完成力量、心肺、拉伸与社群连接。",
    highlights: ["下班即练", "零基础友好", "减压恢复", "阶段反馈"],
    image: "/images/venue/venue-06.webp"
  }
];
