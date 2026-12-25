import type { CareerId } from './careersData';

export interface SimMetric {
  key: string;
  label: string;
  value: number;
  unit: string;
  format?: 'currencyM' | 'currencyCr' | 'percent' | 'score';
}

export interface SimChoice {
  id: string;
  title: string;
  tag: string;
  explanation: string;
  metricDeltas: Record<string, number>;
  whatHappened: string;
  signalStrength: 'sharp' | 'balanced' | 'risky';
  careerAffinityBoost: Partial<Record<CareerId, number>>;
}

export interface SimStage {
  stageNumber: number;
  stageTitle: string;
  timeLabel: string;
  situation: string;
  quickClue: string;
  choices: SimChoice[];
}

export interface CareerSimulation {
  careerId: CareerId;
  title: string;
  subtitle: string;
  yourRole: string;
  storySetup: string;
  initialMetrics: SimMetric[];
  stages: SimStage[];
  outcomeSummary: {
    highTitle: string;
    midTitle: string;
    lowTitle: string;
    highNote: string;
    midNote: string;
    lowNote: string;
  };
}

export const SIMULATIONS: Record<CareerId, CareerSimulation> = {
  vc: {
    careerId: 'vc',
    title: 'Should You Back This Young AI Startup?',
    subtitle: 'Meet a fast-growing startup, check if customers truly love it, and handle a surprise competitor.',
    yourRole: 'You are the Investor deciding whether to write a ₹100 Crore check',
    storySetup:
      'Aether AI makes smart software for warehouse robots. Their sales quadrupled in one year! Another big investor wants to sign a deal with them in 48 hours. You need to decide fast—without making a blind guess.',
    initialMetrics: [
      { key: 'dealValue', label: 'Startup Value', value: 450, unit: ' Cr', format: 'currencyCr' },
      { key: 'ownership', label: 'Your Share', value: 20, unit: '%', format: 'percent' },
      { key: 'trust', label: 'Founder Trust', value: 80, unit: '/100', format: 'score' },
      { key: 'upside', label: 'Return Potential', value: 78, unit: '/100', format: 'score' },
    ],
    stages: [
      {
        stageNumber: 1,
        stageTitle: 'Check What Customers Really Think',
        timeLabel: 'Day 1 · Morning',
        situation:
          'The startup’s slides look amazing, showing happy customers spending more every month. But you notice two smaller customers quietly stopped using the app last quarter.',
        quickClue: 'Clue: One giant customer currently brings in 34% of all sales.',
        choices: [
          {
            id: 'vc-1a',
            title: 'Call the two customers who left—and ask them honestly why',
            tag: 'SMART DETECTIVE WORK',
            explanation: 'Find out if the product broke, or if those two customers simply weren’t the right fit.',
            metricDeltas: { dealValue: 0, ownership: 1, trust: 6, upside: 8 },
            whatHappened:
              'Good call! Those two customers were tiny shops testing a free trial, while the main warehouse clients are expanding 3x. The founder respects your thoroughness.',
            signalStrength: 'sharp',
            careerAffinityBoost: { vc: 18, er: 6 },
          },
          {
            id: 'vc-1b',
            title: 'Skip the phone calls and rush to sign the deal tonight',
            tag: 'SPEED OVER CHECKS',
            explanation: 'Beat the rival investor by trusting the founder’s slide deck.',
            metricDeltas: { dealValue: 30, ownership: -2, trust: 4, upside: -8 },
            whatHappened:
              'You moved fast, but your senior partners grill you on why you didn’t check customer satisfaction—forcing an awkward pause.',
            signalStrength: 'risky',
            careerAffinityBoost: { vc: 8 },
          },
          {
            id: 'vc-1c',
            title: 'Only release half the money now, and half after 6 months',
            tag: 'PLAY IT SAFE',
            explanation: 'Protect your fund by making the founder hit new sales targets first.',
            metricDeltas: { dealValue: -20, ownership: 2, trust: -14, upside: 2 },
            whatHappened:
              'The founder feels you don’t truly believe in them and starts talking seriously to the rival investor.',
            signalStrength: 'balanced',
            careerAffinityBoost: { vc: 10, ib: 6 },
          },
        ],
      },
      {
        stageNumber: 2,
        stageTitle: 'Agree on a Fair Price',
        timeLabel: 'Day 1 · Evening',
        situation:
          'The founder asks for a higher valuation so they give away fewer shares. Your team needs 20% ownership for the risk to be worth it.',
        quickClue: 'Rival investor is offering a slightly higher price—with strict control rules.',
        choices: [
          {
            id: 'vc-2a',
            title: 'Keep your fair price, but promise simple, founder-friendly terms',
            tag: 'WIN-WIN PARTNERSHIP',
            explanation: 'Give the founder freedom to run their company without confusing fine-print traps.',
            metricDeltas: { dealValue: 0, ownership: 0, trust: 10, upside: 9 },
            whatHappened:
              'The founder chooses you over the rival! Smart founders prefer a clean, supportive partner over a slightly higher price tag with strings attached.',
            signalStrength: 'sharp',
            careerAffinityBoost: { vc: 18 },
          },
          {
            id: 'vc-2b',
            title: 'Agree to their higher price, but add hidden payback rules in fine print',
            tag: 'TRICKY FINE PRINT',
            explanation: 'Give them the headline number they want, while quietly protecting your payout first.',
            metricDeltas: { dealValue: 50, ownership: -2, trust: -18, upside: -4 },
            whatHappened:
              'Their lawyer spots the fine print immediately. The founder feels tricked and trust drops sharply.',
            signalStrength: 'risky',
            careerAffinityBoost: { ib: 8, vc: 4 },
          },
          {
            id: 'vc-2c',
            title: 'Meet in the middle: pay a bit more and invest slightly extra',
            tag: 'FAIR COMPROMISE',
            explanation: 'Keep 20% ownership by putting a little more money on the table.',
            metricDeltas: { dealValue: 25, ownership: 0, trust: 6, upside: 4 },
            whatHappened:
              'Solid compromise. Everyone shakes hands and moves forward.',
            signalStrength: 'balanced',
            careerAffinityBoost: { vc: 14 },
          },
        ],
      },
      {
        stageNumber: 3,
        stageTitle: 'A Tech Giant Copies Them!',
        timeLabel: 'Day 2 · 4 Hours Before Signing',
        situation:
          'Right before signing, a massive tech company announces a free tool that looks just like Aether AI. Two partners on your team want to pull out.',
        quickClue: 'Headline news looks scary—but is the giant’s free tool actually good enough?',
        choices: [
          {
            id: 'vc-3a',
            title: 'Run a live 2-hour speed test comparing Aether AI vs. the giant’s free tool',
            tag: 'TEST THE TRUTH',
            explanation: 'Check real performance with engineers instead of panicking over a press release.',
            metricDeltas: { dealValue: 0, ownership: 1, trust: 10, upside: 12 },
            whatHappened:
              'The giant’s free tool lags on real warehouse robots! You walk back into the meeting with hard proof and close the deal.',
            signalStrength: 'sharp',
            careerAffinityBoost: { vc: 20, er: 8 },
          },
          {
            id: 'vc-3b',
            title: 'Use the news to slash your offer price by 25% at the last minute',
            tag: 'LAST-MINUTE SQUEEZE',
            explanation: 'Take advantage of the scary headline to get a cheaper deal.',
            metricDeltas: { dealValue: -90, ownership: 3, trust: -26, upside: -8 },
            whatHappened:
              'The founder walks away on principle and tells other founders not to work with your firm.',
            signalStrength: 'risky',
            careerAffinityBoost: { ib: 6 },
          },
          {
            id: 'vc-3c',
            title: 'Walk away safely to avoid competing against a giant',
            tag: 'SAFE EXIT',
            explanation: 'Keep your money safe in the bank rather than risk a tough fight.',
            metricDeltas: { dealValue: 0, ownership: -20, trust: -10, upside: -15 },
            whatHappened:
              'You lose zero money—but 18 months later, Aether AI becomes worth 5x more.',
            signalStrength: 'balanced',
            careerAffinityBoost: { pw: 8, er: 6 },
          },
        ],
      },
    ],
    outcomeSummary: {
      highTitle: 'Natural Venture Investor!',
      midTitle: 'Thoughtful & Balanced Investor',
      lowTitle: 'Too Focused on Playing It Safe',
      highNote: 'You combined real curiosity with calm conviction—even when headlines looked scary.',
      midNote: 'You have good instincts for protecting money, and can grow even bolder on big opportunities.',
      lowNote: 'Venture Capital rewards building founder trust and testing facts before reacting.',
    },
  },

  ib: {
    careerId: 'ib',
    title: 'Can You Close a ₹3,500 Crore Company Sale?',
    subtitle: 'Manage competing buyers, fix a midnight contract surprise, and win the best deal for your client.',
    yourRole: 'You are the Deal Advisor guiding the company owners',
    storySetup:
      'Meridian Precision makes parts for electric vehicles. The founders want to sell the company. Four serious buyers are interested—two big industry rivals and two investment firms.',
    initialMetrics: [
      { key: 'dealPrice', label: 'Offer Price', value: 3400, unit: ' Cr', format: 'currencyCr' },
      { key: 'certainty', label: 'Chance Deal Closes', value: 82, unit: '%', format: 'percent' },
      { key: 'clientTrust', label: 'Owner Confidence', value: 80, unit: '/100', format: 'score' },
      { key: 'momentum', label: 'Buyer Competition', value: 78, unit: '/100', format: 'score' },
    ],
    stages: [
      {
        stageNumber: 1,
        stageTitle: 'Keep Buyers Competing',
        timeLabel: 'Week 4 · First Offers',
        situation:
          'A big industry rival hints at paying ₹3,600 Cr if you stop talking to everyone else today. Meanwhile, an investment firm offers ₹3,350 Cr in guaranteed cash in 30 days.',
        quickClue: 'If you stop talking to other buyers too early, you lose your bargaining power.',
        choices: [
          {
            id: 'ib-1a',
            title: 'Keep all 4 buyers in a fast 10-day final bidding race',
            tag: 'SMART COMPETITION',
            explanation: 'Use the fast cash buyer to push the big industry rival to put their offer in writing.',
            metricDeltas: { dealPrice: 150, certainty: 4, clientTrust: 10, momentum: 12 },
            whatHappened:
              'Smart move! Worried about losing out, the big rival raises their committed offer and drops extra conditions.',
            signalStrength: 'sharp',
            careerAffinityBoost: { ib: 20 },
          },
          {
            id: 'ib-1b',
            title: 'Stop talking to everyone else to chase the ₹3,600 Cr hint',
            tag: 'CHASE THE BIG NUMBER',
            explanation: 'Lock in one buyer early so you can show the owners a big headline price.',
            metricDeltas: { dealPrice: 100, certainty: -16, clientTrust: -6, momentum: -18 },
            whatHappened:
              'With no competition left, the rival drags their feet and cuts the price by ₹180 Cr two weeks later.',
            signalStrength: 'risky',
            careerAffinityBoost: { ib: 6 },
          },
          {
            id: 'ib-1c',
            title: 'Pick the 30-day cash buyer right away for speed',
            tag: 'FAST & CERTAIN',
            explanation: 'Avoid drama and get cash in the founders’ bank accounts quickly.',
            metricDeltas: { dealPrice: -50, certainty: 10, clientTrust: 2, momentum: -6 },
            whatHappened:
              'Clean and fast, though the founders wonder if they could have gotten ₹150 Cr more.',
            signalStrength: 'balanced',
            careerAffinityBoost: { ib: 12, pw: 5 },
          },
        ],
      },
      {
        stageNumber: 2,
        stageTitle: '11 PM Contract Surprise',
        timeLabel: 'Week 7 · 11:15 PM',
        situation:
          'Lawyers discover that Meridian’s biggest customer (28% of sales) has a clause letting them cancel with 90 days’ notice. Final bids are due at 9 AM tomorrow!',
        quickClue: 'Hiding bad news before a deal closes usually causes buyers to walk away.',
        choices: [
          {
            id: 'ib-2a',
            title: 'Be upfront tonight—and suggest a fair bonus structure if that customer stays',
            tag: 'CREATIVE PROBLEM SOLVING',
            explanation: 'Turn a scary risk into a clear, fair arrangement so buyers don’t panic.',
            metricDeltas: { dealPrice: -30, certainty: 10, clientTrust: 10, momentum: 6 },
            whatHappened:
              'Buyers respect your honesty and love the fair solution. Every final bid arrives on time at 9 AM!',
            signalStrength: 'sharp',
            careerAffinityBoost: { ib: 20, vc: 6 },
          },
          {
            id: 'ib-2b',
            title: 'Keep it quiet for now and hope buyers don’t notice before 9 AM',
            tag: 'RISKY GAMBLE',
            explanation: 'Avoid spooking buyers right before final bids arrive.',
            metricDeltas: { dealPrice: 0, certainty: -30, clientTrust: -22, momentum: -20 },
            whatHappened:
              'Their lawyers find it next week. Trust collapses and the top buyer walks away.',
            signalStrength: 'risky',
            careerAffinityBoost: { ib: 2 },
          },
          {
            id: 'ib-2c',
            title: 'Pause the whole sale for 2 weeks to renegotiate the customer contract',
            tag: 'PAUSE & FIX',
            explanation: 'Delay final bids until you get a fresh 3-year customer signature.',
            metricDeltas: { dealPrice: 30, certainty: -8, clientTrust: -4, momentum: -10 },
            whatHappened:
              'Delaying cools down the excitement, and one buyer moves on to another deal.',
            signalStrength: 'balanced',
            careerAffinityBoost: { ib: 10, pw: 6 },
          },
        ],
      },
      {
        stageNumber: 3,
        stageTitle: 'Pick the Winning Offer',
        timeLabel: 'Week 9 · Final Board Meeting',
        situation:
          'Two final offers sit on the table: Big Rival at ₹3,650 Cr (takes 6 months for government approval) vs. Investment Firm at ₹3,480 Cr (100% cash in 30 days).',
        quickClue: 'A higher price means nothing if government regulators block the deal 6 months later.',
        choices: [
          {
            id: 'ib-3a',
            title: 'Ask the Big Rival to pay a ₹200 Cr penalty if regulators block it—otherwise pick Cash',
            tag: 'PROTECT THE CLIENT',
            explanation: 'Make sure the Big Rival shares the risk if their 6-month approval fails.',
            metricDeltas: { dealPrice: 120, certainty: 8, clientTrust: 12, momentum: 8 },
            whatHappened:
              'The Big Rival agrees to the protection fee! You deliver top price AND peace of mind. Deal closed!',
            signalStrength: 'sharp',
            careerAffinityBoost: { ib: 22 },
          },
          {
            id: 'ib-3b',
            title: 'Recommend the Big Rival unconditionally for the ₹3,650 Cr headline',
            tag: 'MAX PRICE',
            explanation: 'Go for the biggest number on paper.',
            metricDeltas: { dealPrice: 150, certainty: -14, clientTrust: 2, momentum: 0 },
            whatHappened:
              'Great headline, though a 7-month approval wait creates stress for the founders.',
            signalStrength: 'balanced',
            careerAffinityBoost: { ib: 12 },
          },
          {
            id: 'ib-3c',
            title: 'Recommend the ₹3,480 Cr all-cash 30-day close',
            tag: 'STRESS-FREE CASH',
            explanation: 'Guarantee cash in the bank next month with zero waiting.',
            metricDeltas: { dealPrice: 20, certainty: 12, clientTrust: 8, momentum: 4 },
            whatHappened:
              'Zero drama, fast cash, happy founders—a textbook clean sale.',
            signalStrength: 'balanced',
            careerAffinityBoost: { ib: 14, pw: 8 },
          },
        ],
      },
    ],
    outcomeSummary: {
      highTitle: 'Master Deal-Maker!',
      midTitle: 'Dependable Deal Advisor',
      lowTitle: 'Watch Out for Trust & Timing Traps',
      highNote: 'You kept buyers competing, solved a midnight surprise honestly, and protected your client at the finish line.',
      midNote: 'You got a deal across the line; sharper negotiation could unlock even more value.',
      lowNote: 'Great bankers protect client trust and never let competition cool down too early.',
    },
  },

  er: {
    careerId: 'er',
    title: 'Uncover What Everyone Missed About Kestrel Robotics',
    subtitle: 'Do real-world detective work, react to surprise profit news, and convince a big investor.',
    yourRole: 'You are the Stock Analyst deciding whether to recommend Buy or Wait',
    storySetup:
      'Kestrel Robotics stock is at $116. Almost every analyst on TV says "Buy it!" ahead of tomorrow’s profit report. Your job is to check if the hype matches reality.',
    initialMetrics: [
      { key: 'targetPrice', label: 'Your Fair Price', value: 138, unit: '$', format: 'currencyM' },
      { key: 'accuracy', label: 'Call Accuracy', value: 75, unit: '%', format: 'percent' },
      { key: 'pmTrust', label: 'Investor Trust', value: 78, unit: '/100', format: 'score' },
      { key: 'edge', label: 'Edge Over Crowd', value: 70, unit: '/100', format: 'score' },
    ],
    stages: [
      {
        stageNumber: 1,
        stageTitle: 'The Warehouse Clue',
        timeLabel: '24 Hours Before Results',
        situation:
          'You call three robotics distributors. They tell you unsold robots are sitting in warehouses for 68 days instead of 49—even though the company says demand is booming.',
        quickClue: 'Most analysts haven’t called the distributors yet.',
        choices: [
          {
            id: 'er-1a',
            title: 'Warn investors early: "Watch out for short-term hardware discounts tomorrow"',
            tag: 'BRAVE & ORIGINAL',
            explanation: 'Share what you found before the crowd notices—even if it goes against popular opinion.',
            metricDeltas: { targetPrice: -6, accuracy: 14, pmTrust: 12, edge: 16 },
            whatHappened:
              'Three major fund managers call to thank you for the heads-up before the news hits!',
            signalStrength: 'sharp',
            careerAffinityBoost: { er: 22 },
          },
          {
            id: 'er-1b',
            title: 'Stay quiet and agree with everyone else until tomorrow’s report',
            tag: 'FOLLOW THE CROWD',
            explanation: 'Avoid sticking your neck out in case the distributors were wrong.',
            metricDeltas: { targetPrice: 0, accuracy: -8, pmTrust: -10, edge: -14 },
            whatHappened:
              'Your report sounds like everyone else’s. Investors ask why you didn’t spot the slowdown.',
            signalStrength: 'risky',
            careerAffinityBoost: { er: 4 },
          },
          {
            id: 'er-1c',
            title: 'Assume the extra stock is for a huge secret launch and raise your price target',
            tag: 'WISHFUL THINKING',
            explanation: 'Give management the benefit of the doubt without checking further.',
            metricDeltas: { targetPrice: 14, accuracy: -12, pmTrust: -12, edge: -10 },
            whatHappened:
              'Guessing without proof backfires when no secret launch happens.',
            signalStrength: 'risky',
            careerAffinityBoost: { vc: 6 },
          },
        ],
      },
      {
        stageNumber: 2,
        stageTitle: '6:30 AM Profit Surprise!',
        timeLabel: '6:32 AM · Market Open Soon',
        situation:
          'Results are out! Hardware profits dipped because of discounts—just like you warned. BUT their recurring AI software subscriptions jumped +64%! The stock drops -11% in panic.',
        quickClue: 'Software subscriptions make way more profit per dollar than hardware.',
        choices: [
          {
            id: 'er-2a',
            title: 'Tell investors: "Buy the dip! The fast-growing software business is the real story"',
            tag: 'SEE THE BIG PICTURE',
            explanation: 'Look past the temporary hardware discount and spot the booming software engine.',
            metricDeltas: { targetPrice: 16, accuracy: 12, pmTrust: 10, edge: 14 },
            whatHappened:
              'Brilliant! Big investors realize the software business alone is worth $78/share and buy the stock.',
            signalStrength: 'sharp',
            careerAffinityBoost: { er: 22, vc: 6 },
          },
          {
            id: 'er-2b',
            title: 'Panic with the market and tell everyone to sell',
            tag: 'REACT TO HEADLINES',
            explanation: 'Cut your rating because the stock dropped 11% this morning.',
            metricDeltas: { targetPrice: -24, accuracy: -10, pmTrust: -6, edge: -10 },
            whatHappened:
              'You told investors to sell right at the bottom before the stock bounced back.',
            signalStrength: 'risky',
            careerAffinityBoost: { pw: 5 },
          },
          {
            id: 'er-2c',
            title: 'Stay neutral and wait another 3 months to be sure',
            tag: 'WAIT & SEE',
            explanation: 'Wait until hardware inventory clears before making a bold call.',
            metricDeltas: { targetPrice: -6, accuracy: 2, pmTrust: 3, edge: 2 },
            whatHappened:
              'Safe and steady, though fast-moving investors wanted a clearer view.',
            signalStrength: 'balanced',
            careerAffinityBoost: { er: 12 },
          },
        ],
      },
      {
        stageNumber: 3,
        stageTitle: '90-Second Call With a Skeptical Investor',
        timeLabel: '10:15 AM · Live Call',
        situation:
          'A billionaire fund manager interrupts you: "Why should I buy a robotics company that’s discounting its machines right now?"',
        quickClue: 'You have 90 seconds. Give one crystal-clear, fact-backed answer.',
        choices: [
          {
            id: 'er-3a',
            title: '"Every discounted robot locks in 5 years of high-profit software fees!"',
            tag: 'RAZOR-SHARP ANSWER',
            explanation: 'Show the math: the robot is just the doorway to years of software subscriptions.',
            metricDeltas: { targetPrice: 4, accuracy: 10, pmTrust: 12, edge: 10 },
            whatHappened:
              'The fund manager pauses, asks for your spreadsheet, and invests millions that afternoon!',
            signalStrength: 'sharp',
            careerAffinityBoost: { er: 20, vc: 8 },
          },
          {
            id: 'er-3b',
            title: '"Because the robotics market will be huge in 5 years"',
            tag: 'VAGUE HYPE',
            explanation: 'Talk about how big the overall industry is.',
            metricDeltas: { targetPrice: 0, accuracy: -6, pmTrust: -14, edge: -8 },
            whatHappened:
              'The investor hangs up politely—pros hate vague buzzwords without proof.',
            signalStrength: 'risky',
            careerAffinityBoost: { er: 2 },
          },
          {
            id: 'er-3c',
            title: '"Because it’s cheaper than other software stocks right now"',
            tag: 'PRICE COMPARISON',
            explanation: 'Compare its price tag to similar tech companies.',
            metricDeltas: { targetPrice: 2, accuracy: 3, pmTrust: 4, edge: 3 },
            whatHappened:
              'Decent point, though they still want proof that hardware discounts won’t hurt.',
            signalStrength: 'balanced',
            careerAffinityBoost: { er: 12, ib: 5 },
          },
        ],
      },
    ],
    outcomeSummary: {
      highTitle: 'Top-Ranked Stock Detective!',
      midTitle: 'Solid & Careful Analyst',
      lowTitle: 'Don’t Just Follow the Crowd',
      highNote: 'You spotted clues early, stayed calm when the stock dropped, and explained your view clearly.',
      midNote: 'Your thinking is sound; trusting your own research earlier will set you apart.',
      lowNote: 'Great analysts win by finding what others missed—not repeating popular headlines.',
    },
  },

  pw: {
    careerId: 'pw',
    title: 'Guide a Family Through a ₹85 Crore Windfall & Market Crash',
    subtitle: 'Design a safe growth plan, calm a panicking client at 10 PM, and unite two generations.',
    yourRole: 'You are the Personal Wealth Advisor for the Mehta Family',
    storySetup:
      'Vikram Mehta (52) just sold his family business for ₹85 Crore. He wants his money to grow steadily, fund his family’s lifestyle, and stay safe for his two kids.',
    initialMetrics: [
      { key: 'wealth', label: 'Family Wealth', value: 85.0, unit: ' Cr', format: 'currencyCr' },
      { key: 'peaceOfMind', label: 'Peace of Mind', value: 78, unit: '/100', format: 'score' },
      { key: 'clientTrust', label: 'Family Trust', value: 80, unit: '/100', format: 'score' },
      { key: 'safety', label: 'Crash Protection', value: 76, unit: '/100', format: 'score' },
    ],
    stages: [
      {
        stageNumber: 1,
        stageTitle: 'Build the First Plan',
        timeLabel: 'Month 1 · Planning',
        situation:
          'Vikram’s friends are bragging about risky startup bets and hot stocks. He asks you to put half of his ₹85 Crore into high-risk investments right away.',
        quickClue: 'If those risky bets crash, his family’s daily lifestyle could be at risk.',
        choices: [
          {
            id: 'pw-1a',
            title: 'Protect 90% in steady, balanced assets—and give him 10% for fun high-risk bets',
            tag: 'SMART BALANCE',
            explanation: 'Lock in the family’s security first while still letting him enjoy a safe "play bucket".',
            metricDeltas: { wealth: 2.5, peaceOfMind: 10, clientTrust: 10, safety: 14 },
            whatHappened:
              'Vikram loves having a dedicated 10% bucket for exciting ideas without risking his family’s core safety!',
            signalStrength: 'sharp',
            careerAffinityBoost: { pw: 22 },
          },
          {
            id: 'pw-1b',
            title: 'Say yes to 50% high-risk bets so he feels excited',
            tag: 'PEOPLE PLEASING',
            explanation: 'Avoid saying no to a brand-new wealthy client.',
            metricDeltas: { wealth: 3.0, peaceOfMind: -14, clientTrust: -4, safety: -24 },
            whatHappened:
              'It looks exciting for a month, but leaves the family dangerously exposed if markets drop.',
            signalStrength: 'risky',
            careerAffinityBoost: { pw: 4 },
          },
          {
            id: 'pw-1c',
            title: 'Put almost everything in fixed deposits for zero risk',
            tag: 'TOO CAUTIOUS',
            explanation: 'Avoid all stock market ups and downs completely.',
            metricDeltas: { wealth: 0.5, peaceOfMind: 4, clientTrust: -6, safety: 16 },
            whatHappened:
              'Rising prices and taxes quietly eat away at his savings; Vikram feels his money isn’t growing.',
            signalStrength: 'balanced',
            careerAffinityBoost: { pw: 10 },
          },
        ],
      },
      {
        stageNumber: 2,
        stageTitle: 'The 10 PM Market Panic Call',
        timeLabel: 'Month 9 · 9:45 PM',
        situation:
          'Global stock markets suddenly drop -18%! Because of your smart plan, Vikram’s portfolio is only down -7%. Still, he calls in panic: "Sell everything tomorrow morning!"',
        quickClue: 'Selling during a crash locks in losses forever—right before markets recover.',
        choices: [
          {
            id: 'pw-2a',
            title: 'Show him 5 years of living expenses sitting safely in cash—and calm him down',
            tag: 'EMPATHY + CLARITY',
            explanation: 'Remind him his family’s daily life is 100% untouched, so there is zero reason to panic-sell.',
            metricDeltas: { wealth: 4.8, peaceOfMind: 14, clientTrust: 14, safety: 8 },
            whatHappened:
              'Seeing his 5-year cash cushion calms Vikram right away. Six months later, the market rebounds and his wealth grows!',
            signalStrength: 'sharp',
            careerAffinityBoost: { pw: 24, er: 5 },
          },
          {
            id: 'pw-2b',
            title: 'Follow his order and sell everything at 9:15 AM',
            tag: 'ORDER TAKER',
            explanation: 'Do whatever the client demands in the heat of the moment.',
            metricDeltas: { wealth: -6.5, peaceOfMind: -10, clientTrust: -16, safety: -8 },
            whatHappened:
              'You lock in permanent losses. When the market bounces back, Vikram blames you for letting him sell.',
            signalStrength: 'risky',
            careerAffinityBoost: { pw: 2 },
          },
          {
            id: 'pw-2c',
            title: 'Sell just 15% and add temporary crash insurance',
            tag: 'GENTLE COMPROMISE',
            explanation: 'Give him some emotional relief while keeping most of his money invested.',
            metricDeltas: { wealth: 1.4, peaceOfMind: 6, clientTrust: 6, safety: 5 },
            whatHappened:
              'Smart compromise—the insurance costs a small fee, but Vikram stays invested.',
            signalStrength: 'balanced',
            careerAffinityBoost: { pw: 15 },
          },
        ],
      },
      {
        stageNumber: 3,
        stageTitle: 'Two Generations, Two Views',
        timeLabel: 'Month 16 · Family Meeting',
        situation:
          'Vikram’s 26-year-old daughter joins the family meeting and wants to put ₹18 Crore (20% of everything) into risky startup & crypto funds.',
        quickClue: 'Saying "no" harshly pushes away the next generation; saying "yes" risks the family’s core.',
        choices: [
          {
            id: 'pw-3a',
            title: 'Set up a dedicated ₹6 Cr "Next-Gen Venture Fund" with clear rules',
            tag: 'UNITE THE FAMILY',
            explanation: 'Give the daughter real responsibility and a clear budget without risking the core savings.',
            metricDeltas: { wealth: 3.2, peaceOfMind: 10, clientTrust: 12, safety: 6 },
            whatHappened:
              'Both father and daughter feel respected. The Mehta family trusts you for the next 20 years!',
            signalStrength: 'sharp',
            careerAffinityBoost: { pw: 22, vc: 6 },
          },
          {
            id: 'pw-3b',
            title: 'Block the daughter completely—zero risky investing allowed',
            tag: 'STRICT GATEKEEPER',
            explanation: 'Shut down her idea to keep the portfolio traditional.',
            metricDeltas: { wealth: 0.5, peaceOfMind: -6, clientTrust: -14, safety: 4 },
            whatHappened:
              'You win today, but the daughter hires a different advisor the moment she takes over.',
            signalStrength: 'risky',
            careerAffinityBoost: { pw: 5 },
          },
          {
            id: 'pw-3c',
            title: 'Approve the full ₹18 Cr risky shift to keep her happy',
            tag: 'TOO MUCH RISK',
            explanation: 'Win the daughter’s loyalty by saying yes to everything.',
            metricDeltas: { wealth: -1.8, peaceOfMind: -12, clientTrust: -4, safety: -16 },
            whatHappened:
              'Cash gets tight when a surprise tax bill arrives, forcing an awkward sale.',
            signalStrength: 'risky',
            careerAffinityBoost: { vc: 8 },
          },
        ],
      },
    ],
    outcomeSummary: {
      highTitle: 'Trusted Family Wealth Strategist!',
      midTitle: 'Steady & Caring Advisor',
      lowTitle: 'Don’t Let Emotion Drive the Plan',
      highNote: 'You combined smart protection with calm human coaching—and united two generations.',
      midNote: 'Your planning basics are solid; leading tougher emotional conversations will make you unstoppable.',
      lowNote: 'Great wealth advisors are anchors of calm when clients panic or get over-excited.',
    },
  },
};
