import type { LessonSeed } from "../types";

export const grade5Lessons: LessonSeed[] = [
  {
    id: "g5-chinese-baiji",
    grade: 5,
    subject: "chinese",
    unit: "第一单元",
    title: "《白鹭》——优美散文的品读",
    textbook: "人教版语文五年级上册",
    estimatedMinutes: 25,
    knowledge: {
      summary:
        "体会作者把白鹭当作“一首精巧的诗”，学习抓住外形与生活场景写出事物的美。",
      points: [
        "中心句：白鹭是一首精巧的诗 / 一首韵在骨子里的散文诗。",
        "从颜色配合、身段大小写外形之美。",
        "用“钓鱼、瞭望、低飞”等场景写生活之美。",
        "散文特点：形散神聚，语言优美，情感含蓄。",
      ],
      parentTips: [
        "让孩子画出白鹭外形关键词，再对照课文检查是否抓全。",
        "问：为什么说它是“诗”而不是“画”？引导体会韵味。",
        "可带孩子观察小区鸟类，试着用两三句比喻描写。",
      ],
    },
    exercises: [
      {
        id: "g5c1-1",
        type: "choice",
        prompt: "作者认为白鹭是？",
        options: ["一幅画", "一首精巧的诗", "一首流行歌", "一篇议论文"],
        answer: "一首精巧的诗",
        explanation: "开篇点题：白鹭是一首精巧的诗。",
      },
      {
        id: "g5c1-2",
        type: "fill",
        prompt: "白鹭色素的配合，身段的大小，一切都很______。",
        answer: "适宜",
        explanation: "课文强调配合适宜，恰到好处。",
      },
      {
        id: "g5c1-3",
        type: "judge",
        prompt: "《白鹭》主要靠讲故事情节吸引读者。",
        answer: false,
        explanation: "这是优美散文，靠描写与意境打动人，不是情节取胜。",
      },
    ],
  },
  {
    id: "g5-chinese-guwen",
    grade: 5,
    subject: "chinese",
    unit: "第六单元",
    title: "古诗词三首：读懂诗意与情怀",
    textbook: "人教版语文五年级上册",
    estimatedMinutes: 30,
    knowledge: {
      summary:
        "借助注释读懂诗意，抓住关键词体会诗人情感，积累名句并学会迁移运用。",
      points: [
        "读古诗四步：解题目 → 知作者 → 明诗意 → 悟情感。",
        "关注意象（月、秋、山水）背后的心情。",
        "名句不仅要背，还要会说“用在什么场合”。",
        "比较同主题诗，发现不同写法与心境。",
      ],
      parentTips: [
        "先不急着翻译，让孩子讲“画面里有什么”。",
        "用“假如你是诗人”提问，降低理解门槛。",
        "每天睡前复述一句名句 + 一个生活例子。",
      ],
    },
    exercises: [
      {
        id: "g5c2-1",
        type: "choice",
        prompt: "理解古诗最稳妥的第一步通常是？",
        options: ["先背全诗", "结合注释理解诗意", "先写读后感", "只看插图"],
        answer: "结合注释理解诗意",
        explanation: "先借助注释把诗句意思读通，再谈情感与背诵。",
      },
      {
        id: "g5c2-2",
        type: "fill",
        prompt: "古诗里常见的“月”常用来表达______之情。",
        answer: "思乡",
        explanation: "月亮是思乡怀人的经典意象（也可能表高洁等，五年级以思乡为主）。",
      },
      {
        id: "g5c2-3",
        type: "judge",
        prompt: "背出名句就算学好古诗了，不必体会情感。",
        answer: false,
        explanation: "背诵是基础，体会诗人情感和语言之美才是关键。",
      },
    ],
  },
  {
    id: "g5-math-decimals",
    grade: 5,
    subject: "math",
    unit: "第一单元",
    title: "小数乘法：意义与竖式",
    textbook: "人教版数学五年级上册",
    estimatedMinutes: 30,
    knowledge: {
      summary:
        "理解小数乘法的意义，掌握“先按整数乘，再点小数点”的竖式方法。",
      points: [
        "积的小数位数 = 两个因数小数位数之和。",
        "计算时先不管小数点，按整数乘法算。",
        "从积的右边起数出相应位数再点小数点。",
        "验算可用估算：看积是否接近整数估算结果。",
      ],
      parentTips: [
        "先让孩子估算再精算，培养数感，减少点错小数点。",
        "错题优先查：小数位数有没有数错。",
        "用买菜金额举例（如 3.5 元 × 4），联结生活。",
      ],
    },
    exercises: [
      {
        id: "g5m1-1",
        type: "choice",
        prompt: "2.4 × 0.3 的积有几位小数？",
        options: ["1 位", "2 位", "3 位", "0 位"],
        answer: "2 位",
        explanation: "因数共有 1+1=2 位小数，积一般有 2 位小数（0.72）。",
      },
      {
        id: "g5m1-2",
        type: "fill",
        prompt: "计算：1.25 × 4 = ______",
        answer: "5",
        explanation: "1.25×4=5.00，写作 5。",
      },
      {
        id: "g5m1-3",
        type: "judge",
        prompt: "小数乘法竖式中，小数点必须上下对齐。",
        answer: false,
        explanation: "小数乘法竖式按整数乘法对齐末位，不算小数点对齐（那是加减法）。",
      },
    ],
  },
  {
    id: "g5-math-area",
    grade: 5,
    subject: "math",
    unit: "第六单元",
    title: "多边形的面积：转化思想",
    textbook: "人教版数学五年级上册",
    estimatedMinutes: 30,
    knowledge: {
      summary:
        "用割补、平移把平行四边形、三角形、梯形转化成已学图形，推导面积公式。",
      points: [
        "平行四边形面积 = 底 × 高。",
        "三角形面积 = 底 × 高 ÷ 2。",
        "梯形面积 =（上底 + 下底）× 高 ÷ 2。",
        "核心思想：转化——把新图形变成旧图形。",
      ],
      parentTips: [
        "用纸片动手剪拼，比背公式记得牢。",
        "提醒：底和高要互相垂直且对应。",
        "让孩子说清：我是怎么转化的？公式为什么多一个 ÷2？",
      ],
    },
    exercises: [
      {
        id: "g5m2-1",
        type: "choice",
        prompt: "三角形面积公式是？",
        options: ["底×高", "底×高÷2", "（上底+下底）×高", "边长×边长"],
        answer: "底×高÷2",
        explanation: "两个完全一样的三角形可拼成平行四边形，故要 ÷2。",
      },
      {
        id: "g5m2-2",
        type: "fill",
        prompt: "一个平行四边形底 8cm、高 5cm，面积是______平方厘米。",
        answer: "40",
        explanation: "8×5=40。",
      },
      {
        id: "g5m2-3",
        type: "judge",
        prompt: "求三角形面积时，任意一条边乘高再除以 2 都可以，不用对应。",
        answer: false,
        explanation: "必须用对应的底和高，高要垂直于所选的底。",
      },
    ],
  },
  {
    id: "g5-english-daily",
    grade: 5,
    subject: "english",
    unit: "Unit 2",
    title: "Daily Routine —— 日常作息",
    textbook: "湘少版英语五年级上册",
    estimatedMinutes: 25,
    knowledge: {
      summary:
        "用一般现在时描述作息，掌握 get up / have breakfast / go to school 等短语。",
      points: [
        "常用短语：get up, brush teeth, have breakfast, go to school, do homework.",
        "句型：I get up at 6:30. / What time do you…?",
        "第三人称单数：He gets up at 7:00.（动词加 s）",
        "时间表达：at 6:30 / at half past six。",
      ],
      parentTips: [
        "对照孩子真实作息表练说，比背课文更牢。",
        "专门练 He/She 句，避免漏加 s。",
        "可用手势比划时间，帮助记忆 at 几点。",
      ],
    },
    exercises: [
      {
        id: "g5e1-1",
        type: "choice",
        prompt: "She ______ up at 6:40 every day.",
        options: ["get", "gets", "getting", "to get"],
        answer: "gets",
        explanation: "主语 She 是第三人称单数，一般现在时动词加 s。",
      },
      {
        id: "g5e1-2",
        type: "fill",
        prompt: "补全：I ______ breakfast at 7:00.（吃早饭）",
        answer: "have",
        explanation: "have breakfast 是固定搭配。",
      },
      {
        id: "g5e1-3",
        type: "judge",
        prompt: "What time do you go to school? 可以回答：At 7:20.",
        answer: true,
        explanation: "问具体时刻用 What time，可用 At + 时间回答。",
      },
    ],
  },
  {
    id: "g5-english-weather",
    grade: 5,
    subject: "english",
    unit: "Unit 5",
    title: "Weather —— 天气与穿衣建议",
    textbook: "湘少版英语五年级上册",
    estimatedMinutes: 20,
    knowledge: {
      summary:
        "会描述天气并给出简单建议：It’s rainy. Take an umbrella.",
      points: [
        "天气词：sunny, cloudy, rainy, windy, snowy, hot, cold.",
        "句型：What’s the weather like? It’s sunny.",
        "建议句：You should… / Take your coat.",
        "注意：weather 不可数，不用 a weather。",
      ],
      parentTips: [
        "每天看天气预报，用英文说一句今日天气。",
        "出门前玩 30 秒：天气 + 该带什么。",
        "录音让孩子听自己的发音，关注 th / w 等音。",
      ],
    },
    exercises: [
      {
        id: "g5e2-1",
        type: "choice",
        prompt: "What’s the weather like today?",
        options: ["I’m fine.", "It’s rainy.", "It’s a book.", "Yes, I am."],
        answer: "It’s rainy.",
        explanation: "询问天气，用 It’s + 天气形容词回答。",
      },
      {
        id: "g5e2-2",
        type: "fill",
        prompt: "下雨天，提醒对方带伞：Take an ______.",
        answer: "umbrella",
        explanation: "umbrella 伞；注意 an 用在元音音素前。",
      },
      {
        id: "g5e2-3",
        type: "judge",
        prompt: "可以说：It’s a sunny.",
        answer: false,
        explanation: "sunny 是形容词，正确说法是 It’s sunny.",
      },
    ],
  },
];
