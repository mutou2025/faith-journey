// 喜爱的诗歌。注意：还在版权期内的诗歌不转载歌词全文，只写简介并链接到正规来源。

export interface Hymn {
  slug: string;
  zh: string;
  zhAlt?: string;
  en: string;
  author: string;
  year: string;
  favorite?: boolean;
  intro: string[];
  why: string[];
  refs: { r: string; note?: string }[];
  links: { label: string; href: string }[];
  copyright: string;
}

export const hymns: Hymn[] = [
  {
    slug: 'i-know-who-holds-tomorrow',
    zh: '我知谁掌管明天',
    zhAlt: '中文诗本里也常用首句《我不知明日将如何》作歌名',
    en: 'I Know Who Holds Tomorrow',
    author: 'Ira F. Stanphill（艾拉·斯坦菲尔，1914–1993）',
    year: '1950',
    favorite: true,
    intro: [
      '这是一首很多教会都爱唱的福音诗歌。作者斯坦菲尔是美国的传道人，也写了很多福音诗歌。',
      '歌里的意思很简单：我不知道明天会怎样，也不必知道；我只知道是谁掌管明天，是谁牵着我的手。每一段副歌都回到同一个信靠：前面的路也许看不清，但掌管明天的神是清楚的。',
    ],
    why: [
      '这是我最喜欢的一首诗歌。',
      '在看不清前路、等待结果的日子里，人最容易为明天忧虑。这首歌没有说“明天一定会好”，而是把眼光从“明天会怎样”转到“谁掌管明天”。读创世记 16 章时，夏甲在旷野里也是不知道往哪里去，神却找到她、看见她。唱这首歌，就像把同一句话再说一遍：看顾人的神知道我的明天。',
    ],
    refs: [
      { r: '太6:34', note: '耶稣亲口说的“不要为明天忧虑”。' },
      { r: '诗31:15', note: '我的日子、我的时候，都在祂手中。' },
      { r: '赛41:13', note: '“牵着我的手”的那位，就是搀扶我们右手的神。' },
      { r: '诗73:23-24', note: '祂拉着我的右手，用训言引导我。' },
      { r: '雅4:14-15', note: '明天如何我们不知道，所以说“主若愿意”。' },
      { r: '创16:13', note: '夏甲在旷野认识的神：看顾人的神。' },
    ],
    links: [
      { label: '英文原歌资料（Hymnary.org）', href: 'https://hymnary.org/text/i_dont_know_about_tomorrow' },
      { label: '中文版资料（Hymnary.org）', href: 'https://hymnary.org/text/wo_buzhi_mingri_jiang_ruhe' },
      { label: '在 YouTube 搜索中文版', href: 'https://www.youtube.com/results?search_query=%E6%88%91%E4%B8%8D%E7%9F%A5%E6%98%8E%E6%97%A5%E5%B0%86%E5%A6%82%E4%BD%95+%E8%AF%97%E6%AD%8C' },
      { label: 'Search the English song on YouTube', href: 'https://www.youtube.com/results?search_query=I+Know+Who+Holds+Tomorrow+hymn' },
    ],
    copyright: '这首诗歌写于 1950 年，歌词还在版权保护期内，所以这里不转载全文。想看歌词或听歌，可以点上面的链接，或用教会的诗本。',
  },
];

export const hymnBySlug = (slug: string) => hymns.find((h) => h.slug === slug);
