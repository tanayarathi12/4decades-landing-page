export type CareerId = 'vc' | 'ib' | 'er' | 'pw';

export interface CareerProfile {
  id: CareerId;
  name: string;
  shortName: string;
  superpower: string;
  simpleSummary: string;
  image: string;
  accentHex: string;
  softBgHex: string;
  borderHex: string;
  badgeLabel: string;
  heroPreview: {
    question: string;
    statLabel: string;
    statValue: string;
  };
  whatYouActuallyDo: string[];
  mythVsTruth: { myth: string; truth: string }[];
  dayTimeline: { time: string; activity: string; energy: number }[];
  mentorQuote: {
    quote: string;
    person: string;
  };
  comparisonMetrics: {
    creativityAndGuesswork: number;
    numbersAndSpreadsheets: number;
    talkingWithPeople: number;
    fastDeadlines: number;
    workLifeBalance: number;
    longTermReward: number;
  };
  bestForYouIf: string[];
  salaryAndGrowth: string;
}

export const CAREERS: Record<CareerId, CareerProfile> = {
  vc: {
    id: 'vc',
    name: 'Venture Capital',
    shortName: 'VC',
    superpower: 'Spotting Tomorrow’s Big Startups Early',
    simpleSummary:
      'You meet young founders with big ideas and decide which ones deserve millions of dollars before anyone else believes in them.',
    image: '/images/career-vc.jpg',
    accentHex: '#FF5A36',
    softBgHex: '#FFF3EE',
    borderHex: '#FFD3C7',
    badgeLabel: 'STARTUP INVESTING',
    heroPreview: {
      question: 'Would you invest ₹10 Crore in a 2-year-old AI startup?',
      statLabel: 'Success Odds',
      statValue: '1 in 10 wins big',
    },
    whatYouActuallyDo: [
      'Meet passionate founders and test if their product solves a real problem',
      'Check if customers actually love the product and keep coming back',
      'Negotiate fair investment terms without breaking founder trust',
      'Help startups hire key leaders and grow into household names',
    ],
    mythVsTruth: [
      {
        myth: 'You just drink coffee with cool founders and pick apps you like.',
        truth: 'You say "no" to 95% of pitches politely, and have to defend your rare "yes" to skeptical partners.',
      },
      {
        myth: 'You don’t need to understand numbers in Venture Capital.',
        truth: 'Understanding how fast a startup burns cash and earns it back makes or breaks your investment.',
      },
    ],
    dayTimeline: [
      { time: '9:30 AM', activity: 'Read 15 startup pitch decks & pick 2 to call', energy: 65 },
      { time: '11:30 AM', activity: 'Test a new product & interview its early users', energy: 80 },
      { time: '3:00 PM', activity: 'Debate with your team: Is this founder unstoppable?', energy: 90 },
      { time: '6:30 PM', activity: 'Attend a founder demo evening & swap ideas', energy: 70 },
    ],
    mentorQuote: {
      quote:
        'In Venture Capital, following the crowd never makes you great. You win by seeing something true before everyone else agrees.',
      person: 'Early-Stage Venture Partner · 7 Years Experience',
    },
    comparisonMetrics: {
      creativityAndGuesswork: 95,
      numbersAndSpreadsheets: 68,
      talkingWithPeople: 86,
      fastDeadlines: 62,
      workLifeBalance: 72,
      longTermReward: 96,
    },
    bestForYouIf: [
      'You love new technology, startups, and big "what if" questions',
      'You are okay making decisions without having all the facts',
      'You enjoy meeting ambitious people and hearing bold stories',
    ],
    salaryAndGrowth: 'Steady base salary + huge long-term bonus if your startups succeed',
  },
  ib: {
    id: 'ib',
    name: 'Investment Banking',
    shortName: 'IB',
    superpower: 'Architecting Massive Company Deals',
    simpleSummary:
      'When huge companies want to buy another company, merge, or raise billions on the stock market, they call you to make it happen.',
    image: '/images/career-ib.jpg',
    accentHex: '#3730A3',
    softBgHex: '#F2F4FF',
    borderHex: '#C7D2FE',
    badgeLabel: 'BIG DEALS & M&A',
    heroPreview: {
      question: 'A ₹3,500 Cr deal hits a snag at 11 PM. Can you fix it by 9 AM?',
      statLabel: 'Pace & Intensity',
      statValue: 'High-stakes sprints',
    },
    whatYouActuallyDo: [
      'Calculate what a whole company is fairly worth using financial models',
      'Create persuasive presentations for CEOs and company boards',
      'Run competitive auctions so your client gets the highest possible price',
      'Stay calm and solve surprise problems right before deals are signed',
    ],
    mythVsTruth: [
      {
        myth: 'Investment bankers spend all day giving speeches in fancy boardrooms.',
        truth: 'Early in your career, you spend most of your time making sure every number and slide is 100% accurate.',
      },
      {
        myth: 'Once two CEOs shake hands, the deal is over.',
        truth: 'The final weeks of checking contracts and surprises are where deals are actually won or lost.',
      },
    ],
    dayTimeline: [
      { time: '10:00 AM', activity: 'Check buyer interest & update the deal tracker', energy: 70 },
      { time: '2:00 PM', activity: 'Build a valuation model to test a higher offer price', energy: 85 },
      { time: '6:00 PM', activity: 'Practice tomorrow’s presentation with the client CEO', energy: 92 },
      { time: '10:30 PM', activity: 'Solve a surprise contract question before morning', energy: 88 },
    ],
    mentorQuote: {
      quote:
        'Two years in Investment Banking teaches you more about how real businesses work than five years anywhere else.',
      person: 'Vice President, M&A Advisory · 6 Years Experience',
    },
    comparisonMetrics: {
      creativityAndGuesswork: 50,
      numbersAndSpreadsheets: 94,
      talkingWithPeople: 78,
      fastDeadlines: 96,
      workLifeBalance: 28,
      longTermReward: 84,
    },
    bestForYouIf: [
      'You thrive under tight deadlines and high-energy teamwork',
      'You take pride in getting every detail right',
      'You want fast career growth and high early-career pay',
    ],
    salaryAndGrowth: 'High starting salary + big annual cash bonuses',
  },
  er: {
    id: 'er',
    name: 'Equity Research',
    shortName: 'ER',
    superpower: 'Playing Detective on Public Stocks',
    simpleSummary:
      'You investigate companies like Apple or Zomato deeper than anyone else—finding hidden clues that tell investors whether to buy or sell.',
    image: '/images/career-er.jpg',
    accentHex: '#0D9488',
    softBgHex: '#EFFCF9',
    borderHex: '#99F6E4',
    badgeLabel: 'STOCK DETECTIVE',
    heroPreview: {
      question: 'Everyone says "Buy this stock"—but your store visits show trouble. What do you say?',
      statLabel: 'Scoreboard',
      statValue: 'Tested every day',
    },
    whatYouActuallyDo: [
      'Read company reports and visit stores, factories, or suppliers for real clues',
      'Predict how much profit a company will make over the next 3 years',
      'Write clear, sharp reports explaining why the market is wrong about a stock',
      'Defend your stock pick in 2-minute calls with big fund managers',
    ],
    mythVsTruth: [
      {
        myth: 'You just summarize news and quarterly profit announcements.',
        truth: 'If you only repeat what the company said, investors ignore you. You are paid to find what others missed.',
      },
      {
        myth: 'Being good at math is all you need to pick winning stocks.',
        truth: 'Understanding human behavior and why a stock price moves matters just as much as your spreadsheet.',
      },
    ],
    dayTimeline: [
      { time: '7:00 AM', activity: 'Read fresh company results & update your forecast', energy: 92 },
      { time: '9:30 AM', activity: 'Call big investors to pitch your top stock idea', energy: 86 },
      { time: '1:30 PM', activity: 'Interview industry suppliers to check real demand', energy: 74 },
      { time: '5:00 PM', activity: 'Write a 2-page note explaining your findings clearly', energy: 78 },
    ],
    mentorQuote: {
      quote:
        'The stock market grades your homework every single day. Nothing sharpens your thinking faster than putting your prediction in public.',
      person: 'Senior Stock Analyst · 8 Years Experience',
    },
    comparisonMetrics: {
      creativityAndGuesswork: 74,
      numbersAndSpreadsheets: 95,
      talkingWithPeople: 66,
      fastDeadlines: 85,
      workLifeBalance: 64,
      longTermReward: 82,
    },
    bestForYouIf: [
      'You love solving puzzles and proving popular opinions wrong',
      'You enjoy reading, writing clearly, and connecting dots',
      'You like seeing instant feedback on whether your idea was right',
    ],
    salaryAndGrowth: 'Strong salary + bonuses tied to how helpful your calls are',
  },
  pw: {
    id: 'pw',
    name: 'Private Wealth',
    shortName: 'PW',
    superpower: 'Guiding Families & Protecting Life Savings',
    simpleSummary:
      'You become the trusted financial guide for successful families—helping them grow their money safely and stay calm when markets crash.',
    image: '/images/career-pw.jpg',
    accentHex: '#7C3AED',
    softBgHex: '#F7F3FF',
    borderHex: '#DDD6FE',
    badgeLabel: 'WEALTH & TRUST',
    heroPreview: {
      question: 'The market drops 18% and your client wants to sell everything in panic. How do you help?',
      statLabel: 'Core Skill',
      statValue: 'Empathy + Strategy',
    },
    whatYouActuallyDo: [
      'Listen to a family’s life goals—retirement, kids’ education, or selling a business',
      'Build a balanced mix of stocks, bonds, and safe assets so they sleep well at night',
      'Talk clients out of panic-selling when headlines turn scary',
      'Help families save on taxes and pass wealth smoothly to the next generation',
    ],
    mythVsTruth: [
      {
        myth: 'It’s just a sales job pushing random investment plans.',
        truth: 'Top wealth advisors are long-term strategists who protect families from costly emotional mistakes.',
      },
      {
        myth: 'Clients only care about getting the highest possible return.',
        truth: 'Clients stay with you because they trust you to protect their lifestyle when things go wrong.',
      },
    ],
    dayTimeline: [
      { time: '9:30 AM', activity: 'Review global market news & check client portfolios', energy: 62 },
      { time: '11:30 AM', activity: 'Meet a founder who just sold their company to plan next steps', energy: 84 },
      { time: '3:30 PM', activity: 'Reassure an anxious client during a bumpy market week', energy: 88 },
      { time: '5:30 PM', activity: 'Plan tax-saving & family legacy strategies', energy: 68 },
    ],
    mentorQuote: {
      quote:
        'A brilliant investment plan fails if a client panics and quits halfway. Your real superpower is combining smart math with human calm.',
      person: 'Managing Director, Family Office · 11 Years Experience',
    },
    comparisonMetrics: {
      creativityAndGuesswork: 64,
      numbersAndSpreadsheets: 74,
      talkingWithPeople: 98,
      fastDeadlines: 56,
      workLifeBalance: 86,
      longTermReward: 88,
    },
    bestForYouIf: [
      'You are a great listener who builds deep trust easily',
      'You enjoy psychology—understanding why people panic or get greedy',
      'You want a balanced lifestyle with compounding long-term relationships',
    ],
    salaryAndGrowth: 'Steady income that grows every year as client trust compounds',
  },
};

export const CAREER_LIST: CareerProfile[] = [CAREERS.vc, CAREERS.ib, CAREERS.er, CAREERS.pw];

export interface MindCompassQuestion {
  id: string;
  label: string;
  question: string;
  leftPole: string;
  rightPole: string;
  defaultValue: number;
}

export const MIND_COMPASS_QUESTIONS: MindCompassQuestion[] = [
  {
    id: 'ambiguity',
    label: 'How You Like Information',
    question: 'Do you prefer clear rules & proven data, or figuring things out from scratch?',
    leftPole: 'Clear Rules & Data',
    rightPole: 'Figuring It Out',
    defaultValue: 70,
  },
  {
    id: 'conviction',
    label: 'How You Make Bets',
    question: 'Do you prefer playing it safe with the crowd, or backing bold ideas early?',
    leftPole: 'Safe & Proven',
    rightPole: 'Bold & Early',
    defaultValue: 72,
  },
  {
    id: 'human',
    label: 'Where You Get Energy',
    question: 'Do you love deep solo research, or talking & negotiating with people all day?',
    leftPole: 'Deep Solo Research',
    rightPole: 'People & Conversations',
    defaultValue: 64,
  },
  {
    id: 'horizon',
    label: 'Your Patience Level',
    question: 'Do you want to see results tomorrow, or build something huge over 10 years?',
    leftPole: 'Fast Results',
    rightPole: '10-Year Vision',
    defaultValue: 66,
  },
];

export interface MarqueeCardItem {
  id: string;
  career: CareerId;
  tag: string;
  title: string;
  story: string;
  highlight: string;
}

export const MARQUEE_CARDS: MarqueeCardItem[] = [
  {
    id: 'mc1',
    career: 'vc',
    tag: 'Venture Capital',
    title: 'Would you back a 23-year-old founder?',
    story: 'Their app has 50,000 happy users, zero profits yet, and a giant tech company just copied them.',
    highlight: 'Test Your Instinct →',
  },
  {
    id: 'mc2',
    career: 'ib',
    tag: 'Investment Banking',
    title: 'Save a ₹3,500 Crore Deal at Midnight',
    story: 'Two buyers are bidding, and a major contract surprise appears 9 hours before final offers.',
    highlight: 'Step Into the Room →',
  },
  {
    id: 'mc3',
    career: 'er',
    tag: 'Equity Research',
    title: 'Spot What Wall Street Missed',
    story: 'Everyone says the stock is unstoppable, but your store checks show unsold boxes piling up.',
    highlight: 'Make the Call →',
  },
  {
    id: 'mc4',
    career: 'pw',
    tag: 'Private Wealth',
    title: 'Calm a Panicking Founder',
    story: 'The market drops 18% and your client calls at 10 PM demanding to sell everything tomorrow.',
    highlight: 'Guide the Family →',
  },
];
