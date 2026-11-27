import type { LessonSeed } from "../types";

export const grade6Lessons: LessonSeed[] = [
  {
    id: "g6-chinese-grassland",
    grade: 6,
    subject: "chinese",
    unit: "第一单元",
    title: "《草原》——景美·人美·情美",
    textbook: "人教版语文六年级上册",
    estimatedMinutes: 25,
    knowledge: {
      summary:
        "感受草原风光与蒙汉情深，学习抓住景物特点和待客场景表达真情实感。",
      points: [
        "写景：天、地、草、羊群层次分明，色彩鲜明。",
        "写人：热情好客、载歌载舞，体现民族情谊。",
        "中心：草原的风光美，更美的是人心与情谊。",
        "学习静态描写与动态描写结合。",
      ],
      parentTips: [
        "先问孩子：课文哪一段最打动你？为什么？",
        "对比“只写风景”和“风景+人情”，体会作者匠心。",
        "可延伸：湖南家乡美景也可以用层次描写法练笔。",
      ],
    },
    exercises: [
      {
        id: "g6c1-1",
        type: "choice",
        prompt: "《草原》不仅写景美，还着重写了？",
        options: ["交通堵塞", "蒙汉情深的人情美", "城市高楼", "考试方法"],
        answer: "蒙汉情深的人情美",
        explanation: "课文由景及人，突出民族团结与热情好客。",
      },
      {
        id: "g6c1-2",
        type: "fill",
        prompt: "老舍笔下的草原给人的突出感受是______。（景美人美）",
        answer: "景美人美",
        explanation: "风光优美，人情更美，情谊深厚。",
      },
      {
        id: "g6c1-3",
        type: "judge",
        prompt: "阅读写景散文时，只需记住景物名称即可。",
        answer: false,
        explanation: "还要体会写法、情感，以及景物与人物的关系。",
      },
    ],
  },
  {
    id: "g6-chinese-wenyan",
    grade: 6,
    subject: "chinese",
    unit: "第四单元",
    title: "文言文初读：借助注释疏通文意",
    textbook: "人教版语文六年级上册",
    estimatedMinutes: 30,
    knowledge: {
      summary:
        "掌握“读通—读懂—读出味道”的文言学习路径，会用注释和上下文推断词义。",
      points: [
        "先读准字音，再结合注释理解句子。",
        "常见文言词：之、其、乃、遂 等，结合语境理解。",
        "翻译原则：留、补、删、换、调。",
        "读出人物品质与故事道理，不只停留在字词。",
      ],
      parentTips: [
        "不要逐字逼孩子“标准答案式翻译”，先求大意正确。",
        "让孩子用白话讲故事，再回到原文核对关键词。",
        "鼓励圈出不懂的字，查注释后再读一遍。",
      ],
    },
    exercises: [
      {
        id: "g6c2-1",
        type: "choice",
        prompt: "学习文言文时，理解难词最常用的方法是？",
        options: ["凭感觉猜完就过", "结合注释和上下文", "全部跳过", "只看译文不看原文"],
        answer: "结合注释和上下文",
        explanation: "注释 + 上下文是小学生读通文言的基本方法。",
      },
      {
        id: "g6c2-2",
        type: "fill",
        prompt: "翻译文言时，把古汉语换成现代词，这种方法叫______。",
        answer: "换",
        explanation: "“留补删换调”中的“换”，即用现代词语替换文言词。",
      },
      {
        id: "g6c2-3",
        type: "judge",
        prompt: "读懂字词后，还要体会故事说明的道理或人物品质。",
        answer: true,
        explanation: "文言学习最终要走向内容理解与价值感悟。",
      },
    ],
  },
  {
    id: "g6-math-fraction",
    grade: 6,
    subject: "math",
    unit: "第一单元",
    title: "分数乘法：意义与应用",
    textbook: "人教版数学六年级上册",
    estimatedMinutes: 30,
    knowledge: {
      summary:
        "理解“求一个数的几分之几”就是用乘法，掌握分数乘整数、分数乘分数的方法。",
      points: [
        "分数×整数：分子与整数相乘，分母不变，能约分先约分。",
        "分数×分数：分子乘分子，分母乘分母。",
        "求一个数的几分之几用乘法。",
        "单位“1”要找准，再列式。",
      ],
      parentTips: [
        "先画线段图或饼图，再列式，减少“除法乘法搞混”。",
        "强调约分可简化计算，养成先观察的习惯。",
        "应用题先问：把谁看作单位“1”？",
      ],
    },
    exercises: [
      {
        id: "g6m1-1",
        type: "choice",
        prompt: "求 24 的 1/3 是多少，列式为？",
        options: ["24 ÷ 1/3", "24 × 1/3", "24 + 1/3", "1/3 ÷ 24"],
        answer: "24 × 1/3",
        explanation: "求一个数的几分之几，用乘法。",
      },
      {
        id: "g6m1-2",
        type: "fill",
        prompt: "计算：2/5 × 3/4 = ______（填最简分数）",
        answer: "3/10",
        explanation: "分子 2×3=6，分母 5×4=20，约分得 3/10。",
      },
      {
        id: "g6m1-3",
        type: "judge",
        prompt: "分数乘分数时，必须先通分再乘。",
        answer: false,
        explanation: "分数乘法一般直接分子乘分子、分母乘分母，能约分先约分，不必通分。",
      },
    ],
  },
  {
    id: "g6-math-percent",
    grade: 6,
    subject: "math",
    unit: "第六单元",
    title: "百分数：意义与生活应用",
    textbook: "人教版数学六年级上册",
    estimatedMinutes: 25,
    knowledge: {
      summary:
        "理解百分数表示两个量的倍比关系，会在折扣、及格率等情境中灵活运用。",
      points: [
        "百分数：表示一个数是另一个数的百分之几。",
        "读写：50% 读作百分之五十。",
        "百分数与分数、小数互化：45%=0.45=9/20。",
        "生活应用：折扣、出勤率、成活率。",
      ],
      parentTips: [
        "逛超市看折扣标签，让孩子算现价。",
        "区分：百分数后面一般不带单位名称。",
        "先判断“谁和谁比”，再列式。",
      ],
    },
    exercises: [
      {
        id: "g6m2-1",
        type: "choice",
        prompt: "一件上衣打八折，实际是按原价的多少付钱？",
        options: ["8%", "80%", "0.8%", "800%"],
        answer: "80%",
        explanation: "一折是 10%，八折即 80%。",
      },
      {
        id: "g6m2-2",
        type: "fill",
        prompt: "把 0.35 化成百分数是______%。",
        answer: "35",
        explanation: "0.35=35/100=35%。",
      },
      {
        id: "g6m2-3",
        type: "judge",
        prompt: "百分数可以带单位，例如 30% 米。",
        answer: false,
        explanation: "百分数只表示倍比关系，一般不带单位。",
      },
    ],
  },
  {
    id: "g6-english-hobbies",
    grade: 6,
    subject: "english",
    unit: "Unit 1",
    title: "Hobbies —— 兴趣爱好交流",
    textbook: "湘少版英语六年级上册",
    estimatedMinutes: 20,
    knowledge: {
      summary:
        "能询问并介绍爱好，正确使用 like doing / enjoy doing 结构。",
      points: [
        "爱好词汇：reading, swimming, drawing, collecting stamps, playing football.",
        "句型：What do you like doing? I like reading.",
        "like / enjoy / love + doing。",
        "第三人称：He likes playing basketball.",
      ],
      parentTips: [
        "从孩子真实爱好切入，说得出、用得上。",
        "提醒 like 后用 doing，不要用原形乱配。",
        "家庭互访式问答：父母也参与说一句爱好。",
      ],
    },
    exercises: [
      {
        id: "g6e1-1",
        type: "choice",
        prompt: "I like ______ stamps.",
        options: ["collect", "collects", "collecting", "to collecting"],
        answer: "collecting",
        explanation: "like doing sth. 表示喜欢做某事。",
      },
      {
        id: "g6e1-2",
        type: "fill",
        prompt: "问对方爱好：What do you like ______?",
        answer: "doing",
        explanation: "常用 What do you like doing?",
      },
      {
        id: "g6e1-3",
        type: "judge",
        prompt: "He like swimming. 这句话是正确的。",
        answer: false,
        explanation: "主语 He 要用 likes。",
      },
    ],
  },
  {
    id: "g6-english-travel",
    grade: 6,
    subject: "english",
    unit: "Unit 4",
    title: "Travel & Places —— 旅行与地点",
    textbook: "湘少版英语六年级上册",
    estimatedMinutes: 25,
    knowledge: {
      summary:
        "会用 There be 与方位介词描述地点，能进行简单旅行对话。",
      points: [
        "地点词：museum, park, zoo, library, supermarket, cinema.",
        "句型：Where did you go? I went to the museum.",
        "There is / There are 描述某处有什么。",
        "方位介词：in, on, under, next to, behind, between.",
      ],
      parentTips: [
        "用湖南本地景点练对话：Where did you go last weekend?",
        "画一张小区简图，练习 There is… next to…",
        "一般过去时 went / saw 是易错点，单独练。",
      ],
    },
    exercises: [
      {
        id: "g6e2-1",
        type: "choice",
        prompt: "Where did you go last Sunday?",
        options: [
          "I go to the park.",
          "I went to the park.",
          "I going to the park.",
          "I goes to the park.",
        ],
        answer: "I went to the park.",
        explanation: "last Sunday 是过去时间，用 went。",
      },
      {
        id: "g6e2-2",
        type: "fill",
        prompt: "图书馆里有许多书：There ______ many books in the library.",
        answer: "are",
        explanation: "many books 是复数，用 There are。",
      },
      {
        id: "g6e2-3",
        type: "judge",
        prompt: "There be 句型中，be 动词由最近的名词单复数决定（就近原则）。",
        answer: true,
        explanation: "There is a pen and two books… / There are two books and a pen… 需注意就近。",
      },
    ],
  },
];
