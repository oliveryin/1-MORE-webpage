import type { Course } from "@/types/content";

export const courses: Course[] = [
  {
    slug: "crossfit",
    title: "CrossFit 综合体能",
    eyebrow: "力量 / 心肺 / 体操 / 举重",
    summary:
      "以功能性动作为核心，结合有氧、体操和举重训练，帮助你建立全面身体素质，并在变化丰富的 WOD 中持续突破。",
    level: "新手可入门，进阶可竞技",
    idealFor: ["想系统训练", "喜欢挑战", "希望减脂塑形"],
    focus: ["动作模式", "力量耐力", "综合体能", "训练记录"],
    image: "/images/venue/venue-09.webp"
  },
  {
    slug: "hyrox",
    title: "HYROX 训练",
    eyebrow: "赛事备赛 / 混合体能",
    summary:
      "围绕跑步、划船、雪橇、壶铃、波比等训练模块，提升耐力、速度、力量与稳定性，适合备赛和运动表现提升。",
    level: "基础体能以上更佳",
    idealFor: ["HYROX 备赛", "跑步爱好者", "耐力型训练者"],
    focus: ["心肺容量", "配速策略", "功能力量", "比赛节奏"],
    image: "/images/venue/venue-10.webp"
  },
  {
    slug: "pilates",
    title: "普拉提",
    eyebrow: "核心控制 / 体态改善",
    summary:
      "通过器械和垫上训练强化深层核心与身体控制，改善体态、脊柱活动度和运动中的发力效率。",
    level: "零基础友好",
    idealFor: ["久坐白领", "体态调整", "恢复训练"],
    focus: ["核心控制", "灵活度", "体态线条", "身体觉察"],
    image: "/images/venue/venue-11.webp"
  },
  {
    slug: "yoga",
    title: "瑜伽",
    eyebrow: "身心平衡 / 灵活恢复",
    summary:
      "从哈他、阴瑜伽到流瑜伽，帮助你在训练之外恢复呼吸、灵活度和专注力，让身体重新回到平衡。",
    level: "零基础到进阶",
    idealFor: ["压力释放", "柔韧提升", "身心恢复"],
    focus: ["呼吸", "伸展", "稳定", "专注"],
    image: "/images/venue/venue-12.webp"
  },
  {
    slug: "personal-training",
    title: "私教训练",
    eyebrow: "目标定制 / 精准陪练",
    summary:
      "根据体测、运动经历和目标制定训练计划，适合想快速建立基础、突破瓶颈或解决动作短板的会员。",
    level: "按个人阶段定制",
    idealFor: ["动作基础薄弱", "目标明确", "时间有限"],
    focus: ["评估", "计划", "纠错", "反馈"],
    image: "/images/venue/venue-13.webp"
  },
  {
    slug: "strength-foundation",
    title: "力量基础",
    eyebrow: "深蹲 / 硬拉 / 推举 / 拉力",
    summary:
      "围绕推、拉、蹲、髋铰链和核心稳定建立基础力量，让训练回到生活与运动表现的本质。",
    level: "新手友好，适合长期进阶",
    idealFor: ["力量入门", "增肌塑形", "运动表现提升"],
    focus: ["自由重量", "动作质量", "渐进负荷", "核心稳定"],
    image: "/images/venue/venue-14.webp"
  }
];
