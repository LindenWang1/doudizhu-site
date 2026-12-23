import { BIG_JOKER, type Card, rankLabel, SMALL_JOKER, type Suit } from "@/lib/cards";
import type { Combo } from "@/lib/combos";
import type { FeatureId } from "@/lib/game";
import type { Seat } from "@/lib/script";

const SUIT_NAMES: Record<Suit, string> = { spades: "spades", hearts: "hearts", clubs: "clubs", diamonds: "diamonds", joker: "joker" };
const JOKER_NAMES: Record<number, string> = { [SMALL_JOKER]: "Small Joker", [BIG_JOKER]: "Big Joker" };
const SPOKEN_RANKS: Record<number, string> = { 11: "Jack", 12: "Queen", 13: "King", 14: "Ace" };

const rankName = (rank: number) => JOKER_NAMES[rank] ?? rankLabel(rank);
const spokenRank = (rank: number) => SPOKEN_RANKS[rank] ?? rankLabel(rank);
const plural = (rank: number) => `${rankLabel(rank)}s`;

function cardName(card: Card) {
  if (card.suit === "joker") return rankName(card.rank);
  return `${spokenRank(card.rank)} of ${SUIT_NAMES[card.suit]}`;
}

const span = (combo: Combo) => `${rankLabel(combo.low ?? combo.rank)} to ${rankLabel(combo.rank)}`;

const COMBO_NAMES: Record<Combo["kind"], (combo: Combo) => string> = {
  single: (combo) => `Single ${rankName(combo.rank)}`,
  pair: (combo) => `Pair of ${plural(combo.rank)}`,
  trio: (combo) => `Three ${plural(combo.rank)}`,
  trioSingle: (combo) => `Three ${plural(combo.rank)} with a single`,
  trioPair: (combo) => `Three ${plural(combo.rank)} with a pair`,
  chain: (combo) => `Chain, ${span(combo)}`,
  pairChain: (combo) => `Pair chain, ${span(combo)}`,
  airplane: (combo) => `Airplane, ${span(combo)}`,
  airplaneSingles: (combo) => `Airplane with single wings, ${span(combo)}`,
  airplanePairs: (combo) => `Airplane with paired wings, ${span(combo)}`,
  fourTwoSingles: (combo) => `Four ${plural(combo.rank)} with two singles`,
  fourTwoPairs: (combo) => `Four ${plural(combo.rank)} with two pairs`,
  bomb: (combo) => `Bomb of four ${plural(combo.rank)}`,
  rocket: () => "Rocket",
};

const SEAT_NAMES: Record<Seat, string> = { south: "You", east: "East", west: "West" };

export const en = {
  locale: "en",
  htmlLang: "en",
  meta: {
    title: "Dou Di Zhu: learn Fight the Landlord in five minutes",
    description:
      "Learn Dou Di Zhu (斗地主), the three-player card game where one landlord takes on two peasants, by watching a real hand play out in your browser.",
    rulesTitle: "Dou Di Zhu rules: every shape, the bidding and the scoring",
    rulesDescription:
      "The complete rules of Dou Di Zhu (斗地主) on one page: the deal, bidding for landlord, every card combination, bombs and the rocket, scoring, and the house rules you'll run into.",
  },
  paths: { home: "/", rules: "/rules" },
  switchLanguage: { label: "中文", lang: "zh-Hans", home: "/zh", rules: "/zh/rules" },
  header: {
    skip: "Skip to content",
    brand: "Dou Di Zhu",
    sectionsLabel: "Sections",
    nav: [
      { href: "#hand", label: "The hand" },
      { href: "#shapes", label: "Shapes" },
      { href: "#try", label: "Try it" },
      { href: "#stakes", label: "Stakes" },
    ],
    rules: "Rules",
    home: "Back to the lesson",
    openMenu: "Open sections menu",
    closeMenu: "Close sections menu",
    play: "Play now",
    learn: "Learn the game",
  },
  cards: {
    name: cardName,
    joker: "Joker",
    combo: (combo: Combo) => COMBO_NAMES[combo.kind](combo),
    list: (cards: Card[]) => cards.map(cardName).join(", "),
  },
  hero: {
    heading: "Dou Di Zhu, the card game of one landlord against two peasants",
    headline: "Dou Di Zhu",
    han: "斗地主",
    gloss: "“Fight the Landlord”",
    body: "One player becomes the landlord and takes on the other two alone. It’s one of the most played card games in China, and you can learn it right here by watching a single hand play out.",
    learn: "Learn in five minutes",
    play: "Play free in your browser",
    status: "The game itself is still being built. This page teaches the rules it’ll use.",
    kittyLabel: "The kitty: three cards dealt face down. Turn them over.",
    kittyShown: (names: string) => `The kitty: ${names}.`,
    kittyHint: "These three cards are the kitty. Tap to turn them over.",
  },
  hand: {
    title: "Watch one hand, and you’ll know the game",
    intro:
      "This is a real deal, played start to finish. You’re sitting south, and the whole lesson is this one hand. Scroll, or use the arrows, to step through it.",
    seat: (seat: Seat) => SEAT_NAMES[seat],
    landlord: "Landlord",
    peasant: "Peasant",
    pass: "Pass",
    bid: (bid: number) => `Bid ${bid}`,
    kitty: "Kitty",
    cardsLeft: (count: number) => `${count} ${count === 1 ? "card" : "cards"}`,
    stake: "Stake",
    stakeEach: (points: number) => `${points} each`,
    stakeWaiting: "Set by the bid",
    stakeDetail: (bid: number, doublings: number) =>
      doublings === 0 ? `Bid of ${bid}` : `Bid of ${bid}, doubled ${doublings === 1 ? "once" : "twice"}`,
    step: (beat: number, total: number) => `Step ${beat} of ${total}`,
    back: "Back",
    next: "Next",
    again: "Watch it again",
    tableLabel: "The table, seen from your seat",
    yourHand: "Your hand",
    played: (seat: Seat, combo: string) => `${SEAT_NAMES[seat]}: ${combo}`,
    passed: (seat: Seat) => `${SEAT_NAMES[seat]} passed`,
    settlementTitle: "Settled",
    settlement: { landlord: "You, the landlord", east: "East", west: "West" },
    beats: [
      {
        title: "Three players, 17 cards each",
        body: "The deck is 54 cards, both jokers included. Everyone gets 17, and the last three go face down in the middle. That’s the kitty, and it goes to whoever becomes the landlord.",
      },
      {
        title: "Bid to be the landlord",
        body: "Each player bids once: 1, 2, 3 or pass. East opens at 1, West passes and you raise to 2. You’re the landlord now, your bid is the stake, and you’ll play alone against the other two.",
      },
      {
        title: "The kitty turns over",
        body: "The 7♦, 2♥ and 4♣ join your hand while everyone watches. That 7 completes four of a kind, which is a bomb. You hold 20 cards to their 17 each, and the landlord always leads first.",
      },
      {
        title: "Lead with your awkward cards",
        body: "You play three 5s and three 6s with a 3 and a 4 tucked on as wings. That’s an airplane, and nobody holds a higher one. East could break it with the two jokers but keeps them for later.",
      },
      {
        title: "Same shape, only higher",
        body: "Your chain from 9 to King gets topped by East’s 10 to Ace. Every answer has to match the shape and the number of cards, so West, holding no chain at all, passes.",
      },
      {
        title: "A bomb beats any shape",
        body: "You drop the four 7s on East’s chain. Every bomb doubles the stake, so it climbs from 2 to 4. East holds the jokers back again, and the lead comes back to you.",
      },
      {
        title: "One card from winning",
        body: "You lead your pair of 2s. A 2 outranks an Ace, so no pair can top it, and after this you’re holding a single 8.",
      },
      {
        title: "The rocket",
        body: "East plays both jokers. That’s the rocket, the one play nothing can beat, and it doubles the stake again, to 8. Now East has the lead.",
      },
      {
        title: "Out, together",
        body: "East leads three 3s and three 4s with two pairs as wings, a ten-card airplane, and goes out. West never played a card, but the peasants win as a team.",
      },
      {
        title: "Settling up",
        body: "The stake was 2, doubled twice. Each peasant wins 8 and the landlord pays them both, so you lose 16. If you’d gone out first, you’d have collected 16 instead.",
      },
    ],
  },
  shapes: {
    title: "Every shape you can play, from a lone 3 to the rocket",
    intro:
      "Whoever leads picks the shape. Everyone after must answer with the same shape and the same number of cards, only higher, or drop a bomb. Pick a shape to see it.",
    tablist: "Card combinations",
    orderTitle: "Every card, lowest to highest",
    orderNote: "Suits never matter. The 2 sits above the Ace, and only the jokers outrank it.",
    examples: "Examples",
    items: {
      single: { name: "Single", description: "One card. A 2 beats any Ace, and only the jokers beat a 2." },
      pair: { name: "Pair", description: "Two cards of the same rank. The two jokers aren’t a pair, they’re the rocket." },
      trio: {
        name: "Trio",
        description: "Three of a kind. It can carry one extra card or one pair along, and it’s still ranked by the trio alone.",
      },
      chain: {
        name: "Chain",
        description: "Five or more ranks in a row, from 3 at the bottom up to the Ace. The 2 and the jokers never sit in a chain.",
      },
      pairChain: { name: "Pair chain", description: "Three or more pairs in a row, like 5 5 6 6 7 7. It also stops at the Ace." },
      airplane: {
        name: "Airplane",
        description: "Two or more trios in a row. Each trio may bring a wing, either one single or one pair, as long as they all match.",
      },
      fourTwo: {
        name: "Four with two",
        description: "Four of a kind carrying two singles or two pairs. It isn’t a bomb, so it only beats another four with two.",
      },
      bomb: {
        name: "Bomb",
        description: "Four of a kind on its own. It beats any shape that isn’t a bomb, and every bomb played doubles the stake.",
      },
      rocket: { name: "Rocket", description: "Both jokers together. Nothing beats it, and it doubles the stake just like a bomb." },
    },
    ladderTitle: "Bombs, lowest to highest",
    ladderIntro: "A higher bomb beats a lower one, and the rocket sits above them all.",
    rocket: "Rocket",
  },
  puzzle: {
    title: "Your turn to answer",
    intro: "Four quick spots, each one a rule you’ll use every hand. Tap cards in your hand to choose a play.",
    progress: (spot: number, total: number) => `Spot ${spot} of ${total}`,
    played: (name: string) => `${name} played`,
    youPlayed: "You played",
    yourHand: "Your hand",
    idle: "Tap cards in your hand to choose a play.",
    notCombo: "That isn’t a shape yet. Keep picking.",
    beats: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}. That beats the table.`,
    loses: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}, but it doesn’t beat the table.`,
    playedLesson: (lesson: string) => `Played. ${lesson}`,
    clear: "Clear",
    hint: "Hint",
    play: "Play cards",
    next: "Next spot",
    again: "Play these again",
    spots: [
      {
        opponent: "West",
        prompt: "West led a pair of 9s. Answer with a higher pair.",
        lesson: "Same shape, only higher. Your Jacks were the only pair that could do it.",
      },
      {
        opponent: "East",
        prompt: "East played a chain from 4 to 8. Top it with a chain of your own.",
        lesson: "A chain has to match in length, and its top card decides. Either 5 to 9 or 6 to 10 would have worked.",
      },
      {
        opponent: "West",
        prompt: "Three 10s with a 4 tucked on. Find a bigger trio and bring any single with it.",
        lesson: "A trio with a single is ranked by the trio alone, so it doesn’t matter which extra card you bring.",
      },
      {
        opponent: "East",
        prompt: "East played a 2, and you can’t beat it with a single. Look for something stronger.",
        lesson: "A bomb beats any shape, even a lone 2. It doubles the stake as well, so it’s worth saving for a moment like this.",
      },
    ],
  },
  stakes: {
    title: "How the points add up",
    intro:
      "The winning bid sets the stake, and every bomb and rocket doubles it. Change the hand below and watch what the landlord stands to win or lose.",
    bid: "Winning bid",
    bombs: "Bombs played",
    fewerBombs: "One bomb fewer",
    moreBombs: "One bomb more",
    rocket: "Rocket played",
    yes: "Yes",
    no: "No",
    spring: "Spring",
    springNote: "The landlord went out before either peasant played a card, or a peasant went out after the landlord’s first play.",
    winner: "Who went out first",
    landlordWon: "The landlord",
    peasantsWon: "A peasant",
    equation: "Stake",
    each: "for each peasant",
    landlord: "Landlord",
    peasant: (index: number) => `Peasant ${index}`,
    points: (points: number) => `${points > 0 ? "+" : points < 0 ? "−" : ""}${Math.abs(points)}`,
    fromHand: "Load the hand from the lesson",
    variants: "This is the most common way to score. House rules vary, and the full rules list the ones you’ll meet.",
    variantsLink: "See the house rules",
  },
  game: {
    title: "The table is still being set",
    upcoming:
      "The playable game is on its way. When it’s ready, this is where you’ll find it, and it’ll follow the rules you’ve just learned.",
    live: "It’s free, it runs in your browser, and there’s nothing to install.",
    soon: "Coming soon",
    features: {
      practice: { title: "Practice against the computer", body: "Two computer players fill the other seats whenever you have a spare five minutes." },
      aiLevels: { title: "Opponents for every level", body: "Start gentle and turn up the difficulty as you get the hang of it." },
      rooms: { title: "Private rooms", body: "Share a code with two friends and play from wherever you all are." },
      languages: { title: "English and Chinese", body: "Switch languages any time, and each player picks their own." },
      phones: { title: "Made for phones too", body: "The table fits a phone screen, so a hand on the bus works fine." },
      openSource: { title: "Open source", body: "Every line of the rules and the computer players is public." },
    } satisfies Record<FeatureId, { title: string; body: string }>,
  },
  faq: {
    title: "Questions people ask before their first hand",
    items: [
      {
        question: "Why is the 3 the lowest card?",
        answer:
          "That’s just the order the game uses. Ranks run from 3 up through 10, J, Q, K and A, then the 2, then the Small and Big Joker. Suits never matter at all.",
      },
      {
        question: "Can the two peasants talk to each other?",
        answer:
          "Not about their cards. They’re a team, but each plays from their own hand, so the teamwork comes from reading what your partner leads and when they pass.",
      },
      {
        question: "Is the rocket a bomb?",
        answer: "It’s the top one. The rocket beats every bomb, and like a bomb it doubles the stake when it’s played.",
      },
      {
        question: "Can a 2 go in a chain?",
        answer:
          "No. Chains, pair chains and airplanes all stop at the Ace. A 2 can still ride along as the extra card on a trio or a four with two.",
      },
      {
        question: "What’s a spring?",
        answer:
          "It’s when the landlord goes out before either peasant has played a card. It’s rare, and it doubles the stake. Many tables also count it the other way round, when the peasants win and the landlord only ever played their first lead.",
      },
      {
        question: "Does everyone play by the same rules?",
        answer:
          "Not quite. Some tables call and rob the landlord instead of bidding 1 to 3, some cap how far the stake can double, and some keep the kitty hidden from the peasants. The rules page lists the common ones.",
      },
    ],
    whenUpcoming: {
      question: "When can I play?",
      answer: "Soon. The game is being built right now, and this page will link to it the day it’s ready.",
    },
    whenLive: {
      question: "Where do I play?",
      answer: "Right in your browser. Press Play at the top of this page, and you’ll be dealt in.",
    },
  },
  final: {
    title: "You know enough to take a seat at the table",
    upcoming: "Keep the full rules handy for your first few hands. Every shape and the common house rules are on one page.",
    live: "Deal yourself in and play your first hand with the rules you’ve just learned.",
    rules: "Read the full rules",
    play: "Play free",
    credit: "Dou Di Zhu by Linden Wang, 2026.",
    sources: "Rules checked against Pagat and common play.",
  },
  rules: {
    title: "The rules of Dou Di Zhu",
    intro:
      "Everything you need for a game, on one page. If you’d rather learn by watching, the lesson on the main page plays a whole hand for you.",
    contents: "On this page",
    watch: "Watch the lesson",
    facts: [
      { value: "3", label: "players" },
      { value: "54", label: "cards, both jokers included" },
      { value: "17", label: "cards each" },
      { value: "3", label: "in the kitty" },
    ],
    sections: [
      {
        id: "deal",
        title: "The deal",
        body: [
          "Use a standard 52-card deck plus both jokers. Shuffle, deal 17 cards to each of the three players, and leave the last three face down in the middle. Those three are the kitty.",
        ],
      },
      {
        id: "bidding",
        title: "Bidding for landlord",
        body: [
          "Starting from a chosen player and going around once, each player either bids 1, 2 or 3, or passes. A bid has to be higher than any bid before it, and a bid of 3 ends the auction at once.",
          "The highest bidder becomes the landlord and plays alone. The other two are the peasants, and they play as a team. If all three pass, the cards are shuffled and dealt again.",
        ],
      },
      {
        id: "kitty",
        title: "The kitty",
        body: [
          "The landlord turns the three kitty cards face up so everyone can see them, then adds them to their hand. That gives the landlord 20 cards against 17 for each peasant.",
        ],
      },
      {
        id: "order",
        title: "Card order",
        body: [
          "From lowest to highest: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A, 2, Small Joker, Big Joker. Suits never matter.",
        ],
      },
      {
        id: "play",
        title: "Playing a hand",
        body: [
          "The landlord leads first and may play any shape. Going around in turn, each player must either beat it with the same shape and the same number of cards, only higher, or pass. Passing doesn’t stop you from playing later in the hand.",
          "When the other two players pass in a row, the cards are cleared and whoever played last leads again with any shape they like.",
        ],
      },
      {
        id: "bombs",
        title: "Bombs and the rocket",
        body: [
          "A bomb is four cards of the same rank. It beats any shape that isn’t a bomb, and a higher bomb beats a lower one. The rocket, both jokers together, beats everything, bombs included.",
        ],
      },
      {
        id: "winning",
        title: "Winning",
        body: [
          "The hand ends the moment someone plays their last card. If it’s the landlord, the landlord wins. If it’s either peasant, both peasants win, even if the other one still holds every card.",
        ],
      },
      {
        id: "scoring",
        title: "Scoring",
        body: [
          "The winning bid is the stake. Each bomb and the rocket double it, and so does a spring, when the landlord goes out before either peasant has played a card. Most tables also double for an anti-spring, when a peasant goes out and the landlord only ever played their first lead.",
          "The landlord settles with each peasant separately. With a stake of 2 and one bomb, each peasant wins or loses 4, and the landlord wins or loses 8.",
        ],
      },
    ],
    shapesTitle: "Every shape",
    shapesIntro: "These are all the plays allowed. Anything else, like two cards of different ranks, can’t be played.",
    shapeRows: [
      { name: "Single", cards: "7h", note: "Any one card." },
      { name: "Pair", cards: "9h 9c", note: "Two of a rank." },
      { name: "Trio", cards: "Qs Qh Qc", note: "Three of a rank." },
      { name: "Trio with a single", cards: "Qs Qh Qc 4d", note: "Ranked by the trio." },
      { name: "Trio with a pair", cards: "Qs Qh Qc 4d 4s", note: "Ranked by the trio." },
      { name: "Chain", cards: "3s 4h 5c 6d 7s", note: "Five or more in a row, 3 to Ace." },
      { name: "Pair chain", cards: "5s 5h 6c 6d 7s 7h", note: "Three or more pairs in a row." },
      { name: "Airplane", cards: "8s 8h 8c 9s 9h 9c", note: "Two or more trios in a row." },
      { name: "Airplane with single wings", cards: "8s 8h 8c 9s 9h 9c 3d 4d", note: "One single per trio." },
      { name: "Airplane with paired wings", cards: "8s 8h 8c 9s 9h 9c 3d 3s Kd Ks", note: "One pair per trio." },
      { name: "Four with two singles", cards: "Js Jh Jc Jd 3s 5h", note: "Not a bomb." },
      { name: "Four with two pairs", cards: "Js Jh Jc Jd 3s 3h 5h 5d", note: "Not a bomb." },
      { name: "Bomb", cards: "6s 6h 6c 6d", note: "Beats any non-bomb." },
      { name: "Rocket", cards: "SJ BJ", note: "Beats everything." },
    ],
    shapeColumns: { shape: "Shape", example: "Example", note: "Good to know" },
    variantsTitle: "House rules you’ll run into",
    variantsIntro:
      "Dou Di Zhu is played a little differently from table to table. These are the differences that come up most, so it’s worth agreeing on them before the first deal.",
    variantColumns: { rule: "Rule", common: "Most common", other: "Also played" },
    variants: [
      { rule: "Choosing the landlord", common: "Bid 1, 2 or 3, highest wins", other: "Call and rob (叫地主, 抢地主), where each rob doubles the stake" },
      { rule: "The kitty", common: "Shown to everyone", other: "Seen by the landlord only" },
      { rule: "Anti-spring", common: "Doubles the stake when the landlord played only their first lead", other: "Not counted" },
      { rule: "Doubling", common: "No limit", other: "Capped at an agreed amount" },
      { rule: "Everyone passes the bid", common: "Shuffle and deal again", other: "The first bidder becomes landlord at 1" },
    ],
    back: "Back to top",
  },
  toast: { dismiss: "Dismiss" },
  suggestion: { lang: "zh-Hans", message: "这个页面有简体中文版。", accept: "切换到中文" },
};

export type Copy = typeof en;
