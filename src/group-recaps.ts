// 读经小组聚会后的讨论整理（公开页面：不写真名、不写私人代祷内容和个人处境细节）
// 经文只写出处，和合本经文在构建时自动取；英文（NLT）见 src/nlt.ts。

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'verses'; refs: string[] }
  | { kind: 'prayer'; text: string }
  | { kind: 'people'; items: { who: string; text: string; refs: string[] }[] }
  | { kind: 'points'; items: { title: string; text: string; refs?: string[] }[] }
  | { kind: 'hymn'; slug: string; text: string; refs: string[] };

export interface Recap {
  slug: string;
  date: string; // 讨论的日期（多伦多）
  chapter: string;
  title: string;
  summary: string;
  sections: { id: string; title: string; blocks: Block[] }[];
}

export const recaps: Recap[] = [
  {
    slug: 'genesis-16',
    date: '2026-12-03',
    chapter: '创世记 16',
    title: '旷野里看顾人的神',
    summary: '夏甲逃到旷野，神找到她，问她“你从哪里来？要往哪里去？”。这里整理了聚会后的默想、相关经文、圣经里在旷野遇见神的人，还有一首诗歌。',
    sections: [
      {
        id: 'q',
        title: '默想：你从哪里来？要往哪里去？',
        blocks: [
          { kind: 'verses', refs: ['创16:8'] },
          { kind: 'p', text: '如果神今天这样问你，你会怎么回答？可以分两半来想。' },
          {
            kind: 'points',
            items: [
              { title: '我从哪里来？', text: '回顾自己是怎么走到今天的：从哪些经历、伤痛或软弱中来，又是怎样被神寻见的。夏甲是在逃跑中被找到的，我们很多人也是在“逃”的时候遇见神。' },
              { title: '要往哪里去？', text: '诚实说出现在的方向：是在逃避什么，还是在朝向神？天使让夏甲“回到主母那里”，就是回到难处里去，但带着神的应许回去。' },
            ],
          },
          { kind: 'prayer', text: '主啊，我从迷茫和靠自己的路上来，是你先看见了我。我想往你那里去。哪怕要回到不容易的地方，我也愿意顺服，因为你是“看顾人的神”。' },
          { kind: 'p', text: '小组分享时，可以说一件具体的事：哪一次你觉得“神看见了我”。' },
          { kind: 'verses', refs: ['创16:13'] },
        ],
      },
      {
        id: 'possible',
        title: '在人不能，在神凡事都能',
        blocks: [
          { kind: 'p', text: '撒莱等不及，想靠自己的办法让夏甲替她生子（16章）；神却要亲自成就应许。下面几处经文常被一起引用：' },
          { kind: 'verses', refs: ['路18:27', '太19:26', '可10:27', '创18:14'] },
          { kind: 'p', text: '创世记 18:14 是神对撒拉说的话。和这一章对照着读，更能看出：神的应许不需要我们“帮一把”，祂自己能成就。' },
        ],
      },
      {
        id: 'wilderness',
        title: '在旷野遇见神的人',
        blocks: [
          { kind: 'p', text: '旷野常常是人走投无路的地方，却也是神亲自寻找人、对人说话的地方。' },
          {
            kind: 'people',
            items: [
              { who: '夏甲', text: '两次在旷野遇见神：第一次神称她的名，她称神为“看顾人的神”；第二次神开她的眼睛，看见水井。', refs: ['创16:7-13', '创21:14-19'] },
              { who: '雅各', text: '逃往哈兰途中梦见天梯；回程在雅博渡口与神摔跤。', refs: ['创28:10-17', '创32:22-30'] },
              { who: '摩西', text: '在米甸旷野看见荆棘被火烧着，却没有烧毁。', refs: ['出3:1-6'] },
              { who: '以色列民', text: '旷野四十年，有云柱火柱、吗哪，在西奈山领受律法。', refs: ['出13', '出16', '出20'] },
              { who: '以利亚', text: '累到在罗腾树下求死，天使给他饼和水；在何烈山听见“微小的声音”。', refs: ['王上19:4-13'] },
              { who: '大卫', text: '躲避扫罗时，在犹大旷野写下“我心渴想你”。', refs: ['诗63:1'] },
              { who: '施洗约翰', text: '在旷野里，神的话临到他。', refs: ['路3:2'] },
              { who: '耶稣', text: '被圣灵引到旷野，受试探四十天。', refs: ['太4:1-11'] },
              { who: '保罗', text: '蒙召之后去了阿拉伯。', refs: ['加1:17'] },
            ],
          },
          { kind: 'verses', refs: ['何2:14'] },
        ],
      },
      {
        id: 'hard',
        title: '写给在难处、在等待中的人',
        blocks: [
          { kind: 'p', text: '如果你正在一段看不清前路的日子里，读到夏甲，也许不是偶然。' },
          {
            kind: 'points',
            items: [
              { title: '旷野不代表神离开了你', text: '夏甲最孤单的时候，正是神找到她的时候。你现在的处境，神看见了。' },
              { title: '神先问，再陪你走', text: '“你从哪里来？要往哪里去？”不是责备，是邀请你把心里的话说出来。你可以就这样诚实地告诉神：我累了，我不知道往哪里去。' },
              { title: '旷野是过程，不是终点', text: '以利亚累到求死，神没有先讲道理，而是让他吃、让他睡，再带他往前走。在难处中，先照顾好自己的身体和休息，这也是神的看顾。', refs: ['王上19:5-8'] },
              { title: '你不需要一个人扛', text: '读经小组、教会的弟兄姊妹，可以是神放在你旷野里的“水井”。愿意的话，可以请一两位信任的人为你祷告。' },
            ],
          },
          { kind: 'p', text: '几段可以抓住的经文：' },
          { kind: 'verses', refs: ['诗23:1', '诗23:4', '书1:9', '彼前5:7', '箴16:9'] },
          { kind: 'prayer', text: '看顾人的神，你知道我从哪里来，也知道我要往哪里去。我把正在等待的事和对明天的担心，都交在你手里。求你赐我智慧和平安，也让帮助我的人有智慧。无论结果如何，求你让我不惧怕，因为你与我同在。我愿意继续跟随你。奉耶稣的名，阿们。' },
        ],
      },
      {
        id: 'hymn',
        title: '一首诗歌：《我知谁掌管明天》',
        blocks: [
          { kind: 'hymn', slug: 'i-know-who-holds-tomorrow', text: '这首诗歌唱的正是旷野里的心情：明天的事我们看不清，但我们知道是谁牵着我们的手。今晚就把明天交给祂，好好休息。', refs: ['太6:34'] },
        ],
      },
    ],
  },
];

export const recapByDate = (date: string) => recaps.find((r) => r.date === date);
