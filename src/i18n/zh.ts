import { BIG_JOKER, type Card, rankLabel, SMALL_JOKER, type Suit } from "@/lib/cards";
import type { Combo } from "@/lib/combos";
import type { FeatureId } from "@/lib/game";
import type { Seat } from "@/lib/script";
import type { Copy } from "./en";

const SUIT_NAMES: Record<Suit, string> = { spades: "黑桃", hearts: "红桃", clubs: "梅花", diamonds: "方块", joker: "王" };
const JOKER_NAMES: Record<number, string> = { [SMALL_JOKER]: "小王", [BIG_JOKER]: "大王" };

const rankName = (rank: number) => JOKER_NAMES[rank] ?? rankLabel(rank);

function cardName(card: Card) {
  if (card.suit === "joker") return rankName(card.rank);
  return `${SUIT_NAMES[card.suit]}${rankLabel(card.rank)}`;
}

const span = (combo: Combo) => `${rankLabel(combo.low ?? combo.rank)}到${rankLabel(combo.rank)}`;

const COMBO_NAMES: Record<Combo["kind"], (combo: Combo) => string> = {
  single: (combo) => `单张${rankName(combo.rank)}`,
  pair: (combo) => `一对${rankLabel(combo.rank)}`,
  trio: (combo) => `三个${rankLabel(combo.rank)}`,
  trioSingle: (combo) => `三带一，三个${rankLabel(combo.rank)}`,
  trioPair: (combo) => `三带一对，三个${rankLabel(combo.rank)}`,
  chain: (combo) => `顺子，${span(combo)}`,
  pairChain: (combo) => `连对，${span(combo)}`,
  airplane: (combo) => `飞机，${span(combo)}`,
  airplaneSingles: (combo) => `飞机带单翅膀，${span(combo)}`,
  airplanePairs: (combo) => `飞机带对翅膀，${span(combo)}`,
  fourTwoSingles: (combo) => `四带二，四个${rankLabel(combo.rank)}`,
  fourTwoPairs: (combo) => `四带两对，四个${rankLabel(combo.rank)}`,
  bomb: (combo) => `炸弹，四个${rankLabel(combo.rank)}`,
  rocket: () => "王炸",
};

const SEAT_NAMES: Record<Seat, string> = { south: "你", east: "下家", west: "上家" };

export const zh: Copy = {
  locale: "zh",
  htmlLang: "zh-Hans",
  meta: {
    title: "斗地主：五分钟学会这款三人牌戏",
    description: "看一手真实的牌从头打到尾，就能学会斗地主：一个地主对两个农民，规则、牌型和计分一页讲清。",
    rulesTitle: "斗地主规则：所有牌型、叫分和计分",
    rulesDescription: "斗地主完整规则一页看完：发牌、叫地主、所有牌型、炸弹和王炸、计分，以及各地常见的不同玩法。",
  },
  paths: { home: "/zh", rules: "/zh/rules" },
  switchLanguage: { label: "English", lang: "en", home: "/", rules: "/rules" },
  header: {
    skip: "跳到正文",
    brand: "斗地主",
    sectionsLabel: "页面章节",
    nav: [
      { href: "#hand", label: "看一手牌" },
      { href: "#shapes", label: "牌型" },
      { href: "#try", label: "试一试" },
      { href: "#stakes", label: "计分" },
    ],
    rules: "规则",
    home: "回到教程",
    openMenu: "打开章节菜单",
    closeMenu: "关闭章节菜单",
    play: "开始游戏",
    learn: "学习玩法",
  },
  cards: {
    name: cardName,
    joker: "王",
    combo: (combo: Combo) => COMBO_NAMES[combo.kind](combo),
    list: (cards: Card[]) => cards.map(cardName).join("、"),
  },
  hero: {
    heading: "斗地主：一个地主对两个农民的扑克牌游戏",
    headline: "斗地主",
    han: "斗地主",
    gloss: "Dou Di Zhu",
    body: "一人当地主，独自对抗另外两人。斗地主是国内玩得最多的牌戏之一，在这里看一手牌从头打到尾，你就能学会。",
    learn: "五分钟学会",
    play: "在浏览器里免费玩",
    status: "游戏本身还在制作中。这一页讲的就是它将采用的规则。",
    kittyLabel: "底牌：三张扣着的牌。点击翻开。",
    kittyShown: (names: string) => `底牌：${names}。`,
    kittyHint: "这三张就是底牌。点一下把它们翻过来。",
  },
  hand: {
    title: "看完这一手，你就会玩了",
    intro: "这是一副真实的牌，从发牌打到结算。你坐在下方，整个教程就是这一手牌。往下滚动，或者用箭头按钮，一步一步看。",
    seat: (seat: Seat) => SEAT_NAMES[seat],
    landlord: "地主",
    peasant: "农民",
    pass: "不要",
    bid: (bid: number) => `${bid}分`,
    kitty: "底牌",
    cardsLeft: (count: number) => `${count}张`,
    stake: "底注",
    stakeEach: (points: number) => `每人${points}分`,
    stakeWaiting: "由叫分决定",
    stakeDetail: (bid: number, doublings: number) => (doublings === 0 ? `叫了${bid}分` : `叫了${bid}分，翻了${doublings}倍`),
    step: (beat: number, total: number) => `第${beat}步，共${total}步`,
    back: "上一步",
    next: "下一步",
    again: "再看一遍",
    tableLabel: "从你的座位看到的牌桌",
    yourHand: "你的手牌",
    played: (seat: Seat, combo: string) => `${SEAT_NAMES[seat]}：${combo}`,
    passed: (seat: Seat) => `${SEAT_NAMES[seat]}：不要`,
    settlementTitle: "结算",
    settlement: { landlord: "你（地主）", east: "下家", west: "上家" },
    beats: [
      {
        title: "三个人，每人十七张",
        body: "一副牌五十四张，大小王都在。每人发十七张，最后三张扣在中间，这就是底牌，归最后当上地主的人。",
      },
      {
        title: "叫分抢地主",
        body: "每人叫一次：一分、二分、三分，或者不叫。下家先叫一分，上家不叫，你叫二分。你成了地主，叫的分就是底注，接下来你一个人对付另外两家。",
      },
      {
        title: "翻开底牌",
        body: "方块7、红桃2、梅花4亮给所有人看，然后归你。这张7正好凑成四张7，就是一个炸弹。你手里二十张，他们各十七张，地主先出牌。",
      },
      {
        title: "先把难出的牌打掉",
        body: "你出三个5和三个6，再带上一张3和一张4当翅膀，这就是飞机。没人有更大的飞机。下家本可以用王炸压住，但留着没出。",
      },
      {
        title: "同样的牌型，只是更大",
        body: "你出9到K的顺子，下家用10到A压住。接牌必须牌型和张数都一样，上家没有顺子，只能不要。",
      },
      {
        title: "炸弹能压任何牌型",
        body: "你用四个7炸掉下家的顺子。每出一个炸弹，底注翻一倍，从二分变成四分。下家还是留着王炸，出牌权回到你手上。",
      },
      {
        title: "只差一张",
        body: "你出一对2。2比A大，没有哪一对能压过它，出完你手里只剩一张8。",
      },
      {
        title: "王炸",
        body: "下家打出两张王，这就是王炸，什么牌都压不过它，底注再翻一倍，变成八分。现在轮到下家出牌。",
      },
      {
        title: "一起走完",
        body: "下家出三个3、三个4，带两对当翅膀，一个十张的飞机，一手出完。上家一张牌都没出，但农民是一队，一起赢了。",
      },
      {
        title: "结算",
        body: "底注二分，翻了两倍。两个农民各赢八分，地主两家都要赔，所以你输十六分。要是你先出完，就是你赢十六分。",
      },
    ],
  },
  shapes: {
    title: "所有能出的牌型，从一张3到王炸",
    intro: "先出牌的人决定牌型。后面的人必须出同样牌型、同样张数、但更大的牌，或者出炸弹。点一个牌型看看。",
    tablist: "牌型",
    orderTitle: "所有牌，从小到大",
    orderNote: "不分花色。2比A大，只有大小王比2大。",
    examples: "例子",
    items: {
      single: { name: "单张", description: "一张牌。2比任何A都大，只有王比2大。" },
      pair: { name: "对子", description: "两张同样点数的牌。大小王放在一起不是对子，是王炸。" },
      trio: { name: "三张", description: "三张同样点数的牌。可以带一张单牌或一对，大小只看那三张。" },
      chain: { name: "顺子", description: "五张或更多连续的点数，从3到A。2和王都不能进顺子。" },
      pairChain: { name: "连对", description: "三对或更多连续的对子，比如556677。同样最大到A。" },
      airplane: { name: "飞机", description: "两个或更多连续的三张。每个三张可以带一个翅膀，单牌或对子，但要带一样的。" },
      fourTwo: { name: "四带二", description: "四张同样的牌带两张单牌或两对。它不是炸弹，只能压另一个四带二。" },
      bomb: { name: "炸弹", description: "单独出的四张同样的牌。能压任何不是炸弹的牌型，每出一个，底注翻一倍。" },
      rocket: { name: "王炸", description: "大小王一起出。没有牌能压过它，和炸弹一样让底注翻倍。" },
    },
    ladderTitle: "炸弹，从小到大",
    ladderIntro: "大的炸弹压小的炸弹，王炸比所有炸弹都大。",
    rocket: "王炸",
  },
  puzzle: {
    title: "轮到你出牌了",
    intro: "四个小练习，每个都是你以后每手牌都会用到的规则。点手里的牌来选择要出的牌。",
    progress: (spot: number, total: number) => `第${spot}题，共${total}题`,
    played: (name: string) => `${name}出了`,
    youPlayed: "你出了",
    yourHand: "你的手牌",
    idle: "点手里的牌来选择要出的牌。",
    notCombo: "这还不是一个牌型，继续选。",
    beats: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}，能压住。`,
    loses: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}，但压不住。`,
    playedLesson: (lesson: string) => `已出牌。${lesson}`,
    clear: "清除",
    hint: "提示",
    play: "出牌",
    next: "下一题",
    again: "再做一遍",
    spots: [
      {
        opponent: "上家",
        prompt: "上家出了一对9。用更大的对子压住它。",
        lesson: "同样的牌型，只是更大。你手里只有一对J能做到。",
      },
      {
        opponent: "下家",
        prompt: "下家出了4到8的顺子。用你自己的顺子压住它。",
        lesson: "顺子的张数必须一样，比的是最大那张。5到9或者6到10都可以。",
      },
      {
        opponent: "上家",
        prompt: "三个10带一张4。找一个更大的三张，随便带一张单牌。",
        lesson: "三带一只比三张的大小，带哪张单牌都没关系。",
      },
      {
        opponent: "下家",
        prompt: "下家出了一张2，单张压不住。找找更厉害的。",
        lesson: "炸弹能压任何牌型，连单张2也不例外。它还会让底注翻倍，所以值得留到这种时候用。",
      },
    ],
  },
  stakes: {
    title: "分数是怎么算的",
    intro: "最后叫的分就是底注，每出一个炸弹或王炸就翻一倍。改一改下面这手牌，看看地主能赢多少、输多少。",
    bid: "叫分",
    bombs: "炸弹数",
    fewerBombs: "少一个炸弹",
    moreBombs: "多一个炸弹",
    rocket: "出了王炸",
    yes: "是",
    no: "否",
    spring: "春天",
    springNote: "地主出完牌时两个农民一张都没出过，或者地主只出过一手牌就被农民出完了（反春）。",
    winner: "谁先出完",
    landlordWon: "地主",
    peasantsWon: "农民",
    equation: "底注",
    each: "每个农民",
    landlord: "地主",
    peasant: (index: number) => `农民${index}`,
    points: (points: number) => `${points > 0 ? "+" : points < 0 ? "−" : ""}${Math.abs(points)}`,
    fromHand: "载入教程里的那手牌",
    variants: "这是最常见的计分方法。各地玩法不同，完整规则里列出了常见的几种。",
    variantsLink: "看看不同玩法",
  },
  game: {
    title: "牌桌还在布置",
    upcoming: "可以玩的游戏正在路上。做好以后就在这里，规则就是你刚学的这些。",
    live: "免费，在浏览器里就能玩，不用安装任何东西。",
    soon: "即将推出",
    features: {
      practice: { title: "和电脑练习", body: "有空的五分钟，两个电脑玩家随时陪你打一局。" },
      aiLevels: { title: "难度随你选", body: "先从简单的开始，熟练了再调高难度。" },
      rooms: { title: "私人房间", body: "把房间号发给两个朋友，各自在哪儿都能一起玩。" },
      languages: { title: "中文和英文", body: "随时切换语言，每个玩家用自己习惯的。" },
      phones: { title: "手机也能玩", body: "牌桌适配手机屏幕，坐车时打一手也没问题。" },
      openSource: { title: "开源", body: "规则和电脑玩家的每一行代码都是公开的。" },
    } satisfies Record<FeatureId, { title: string; body: string }>,
  },
  faq: {
    title: "第一次上桌前，大家常问的问题",
    items: [
      {
        question: "为什么3是最小的牌？",
        answer: "这就是斗地主的大小顺序：从3往上到10、J、Q、K、A，然后是2，再往上是小王和大王。花色完全不分大小。",
      },
      {
        question: "两个农民可以商量吗？",
        answer: "不能说自己的牌。他们是一队，但各打各的手牌，配合靠的是看懂队友出什么、什么时候不要。",
      },
      {
        question: "王炸算炸弹吗？",
        answer: "算，而且是最大的。王炸能压所有炸弹，出了以后底注也和炸弹一样翻倍。",
      },
      {
        question: "2能放进顺子吗？",
        answer: "不能。顺子、连对和飞机都最大到A。不过2可以当三带一或四带二里带的那张牌。",
      },
      {
        question: "什么是春天？",
        answer: "地主出完牌时，两个农民一张都没出过，就是春天。很少见，底注翻倍。很多地方也算反春：农民赢了，而地主只出过第一手牌。",
      },
      {
        question: "大家的规则都一样吗？",
        answer: "不完全一样。有的地方不叫分，而是叫地主、抢地主；有的给翻倍设上限；有的底牌不给农民看。规则页列出了常见的几种。",
      },
    ],
    whenUpcoming: { question: "什么时候能玩？", answer: "快了。游戏正在制作，做好的那天这一页就会放上链接。" },
    whenLive: { question: "在哪里玩？", answer: "就在浏览器里。点页面顶部的“开始游戏”，马上给你发牌。" },
  },
  final: {
    title: "你已经可以上桌了",
    upcoming: "刚开始打的几手，把完整规则放在手边。所有牌型和常见的不同玩法都在一页里。",
    live: "坐下来发牌，用刚学的规则打第一手吧。",
    rules: "查看完整规则",
    play: "免费开始",
    credit: "斗地主，Linden Wang 制作，2026。",
    sources: "规则参照 Pagat 及常见玩法整理。",
  },
  rules: {
    title: "斗地主规则",
    intro: "打一局需要知道的，都在这一页。如果你更喜欢边看边学，主页的教程会替你打完一整手牌。",
    contents: "本页内容",
    watch: "看教程",
    facts: [
      { value: "3", label: "名玩家" },
      { value: "54", label: "张牌，含大小王" },
      { value: "17", label: "每人手牌张数" },
      { value: "3", label: "张底牌" },
    ],
    sections: [
      {
        id: "deal",
        title: "发牌",
        body: ["用一副普通的五十二张牌，加上大小王。洗牌后给三人各发十七张，最后三张扣在中间，这就是底牌。"],
      },
      {
        id: "bidding",
        title: "叫地主",
        body: [
          "从选定的一人开始，按顺序每人叫一次：一分、二分、三分，或者不叫。叫的分必须比前面的高，有人叫三分就立即结束。",
          "叫分最高的人当地主，一个人打。另外两人是农民，一起配合。如果三人都不叫，就重新洗牌发牌。",
        ],
      },
      {
        id: "kitty",
        title: "底牌",
        body: ["地主把三张底牌翻开给所有人看，然后收进手里。这样地主有二十张，每个农民十七张。"],
      },
      {
        id: "order",
        title: "牌的大小",
        body: ["从小到大：3、4、5、6、7、8、9、10、J、Q、K、A、2、小王、大王。不分花色。"],
      },
      {
        id: "play",
        title: "出牌",
        body: [
          "地主先出，可以出任何牌型。按顺序轮流，每人要么出同样牌型、同样张数、但更大的牌，要么不要。这一轮不要，不影响后面继续出牌。",
          "另外两家连续不要时，这一轮结束，最后出牌的人重新出，牌型随意。",
        ],
      },
      {
        id: "bombs",
        title: "炸弹和王炸",
        body: ["四张同样点数的牌是炸弹，能压任何不是炸弹的牌型，大炸弹压小炸弹。王炸就是大小王一起出，比所有牌都大，炸弹也不例外。"],
      },
      {
        id: "winning",
        title: "胜负",
        body: ["有人出完最后一张牌，这一手就结束。如果是地主，地主赢；如果是任何一个农民，两个农民都赢，哪怕另一个农民一张牌都没出。"],
      },
      {
        id: "scoring",
        title: "计分",
        body: [
          "最后叫的分就是底注。每个炸弹和王炸都让它翻一倍，春天也翻一倍，也就是地主出完牌时两个农民一张都没出过。大多数地方也算反春：农民出完牌时，地主只出过第一手牌，同样翻一倍。",
          "地主和每个农民分别结算。底注二分、出过一个炸弹，每个农民输赢四分，地主输赢八分。",
        ],
      },
    ],
    shapesTitle: "所有牌型",
    shapesIntro: "下面是所有能出的牌型。其他组合，比如两张点数不同的牌，都不能出。",
    shapeRows: [
      { name: "单张", cards: "7h", note: "任何一张牌。" },
      { name: "对子", cards: "9h 9c", note: "两张同点数。" },
      { name: "三张", cards: "Qs Qh Qc", note: "三张同点数。" },
      { name: "三带一", cards: "Qs Qh Qc 4d", note: "只比三张的大小。" },
      { name: "三带一对", cards: "Qs Qh Qc 4d 4s", note: "只比三张的大小。" },
      { name: "顺子", cards: "3s 4h 5c 6d 7s", note: "五张或更多连续，3到A。" },
      { name: "连对", cards: "5s 5h 6c 6d 7s 7h", note: "三对或更多连续的对子。" },
      { name: "飞机", cards: "8s 8h 8c 9s 9h 9c", note: "两个或更多连续的三张。" },
      { name: "飞机带单翅膀", cards: "8s 8h 8c 9s 9h 9c 3d 4d", note: "每个三张带一张单牌。" },
      { name: "飞机带对翅膀", cards: "8s 8h 8c 9s 9h 9c 3d 3s Kd Ks", note: "每个三张带一对。" },
      { name: "四带二", cards: "Js Jh Jc Jd 3s 5h", note: "不是炸弹。" },
      { name: "四带两对", cards: "Js Jh Jc Jd 3s 3h 5h 5d", note: "不是炸弹。" },
      { name: "炸弹", cards: "6s 6h 6c 6d", note: "能压任何非炸弹。" },
      { name: "王炸", cards: "SJ BJ", note: "比什么都大。" },
    ],
    shapeColumns: { shape: "牌型", example: "例子", note: "要点" },
    variantsTitle: "你会遇到的不同玩法",
    variantsIntro: "斗地主各桌玩法略有不同。下面是最常遇到的差别，第一次发牌前最好先说好。",
    variantColumns: { rule: "规则", common: "最常见", other: "也有人这样玩" },
    variants: [
      { rule: "怎么定地主", common: "叫一分、二分或三分，最高的当地主", other: "叫地主、抢地主，每抢一次底注翻倍" },
      { rule: "底牌", common: "亮给所有人看", other: "只有地主能看" },
      { rule: "反春", common: "地主只出过第一手牌时，底注翻倍", other: "不算" },
      { rule: "翻倍", common: "不设上限", other: "约定一个封顶倍数" },
      { rule: "三人都不叫", common: "重新洗牌发牌", other: "第一个叫的人以一分当地主" },
    ],
    back: "回到顶部",
  },
  toast: { dismiss: "关闭" },
  suggestion: { lang: "en", message: "This page is also in English.", accept: "Switch to English" },
};
