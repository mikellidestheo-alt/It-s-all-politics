/* =====================================================================
   QUESTION BANK — edit this file to change questions or scoring.
   ---------------------------------------------------------------------
   Each option gives points to one or more STRANDS:
     trad      Traditional / One-Nation Conservatism
     neolib    New Right: Neo-liberal          (Conservatism)
     neocon    New Right: Neo-conservative     (Conservatism)
     classical Classical Liberalism
     modern    Modern Liberalism
     marxist   Marxism / Revolutionary Socialism
     socdem    Social Democracy
     thirdway  Third Way
   "echo" is shown on the results screen (who this answer sounds like).
   "terms" are the clickable "power words" students can use when explaining.
   Option order is shuffled for every student, so write them in any order.
   ===================================================================== */

const CHAPTERS = [
  {
    id: "nature",
    number: 1,
    title: "Human Nature",
    tags: ["Optimism vs Pessimism", "Rationality", "Individual vs Collective"],
    image: "assets/images/art/ch1-leviathan.jpg",
    caption: "Frontispiece of Hobbes's Leviathan, 1651",
    blurb: "Are people selfish or co-operative? Rational or limited? Fixed or shaped by society? Every ideology starts here."
  },
  {
    id: "state",
    number: 2,
    title: "The State",
    tags: ["Role & Scope", "Legitimacy & Authority", "Interventionism"],
    image: "assets/images/art/ch2-liberty.jpg",
    caption: "Delacroix, Liberty Leading the People, 1830",
    blurb: "What is government for, how big should it be, and how should it change?"
  },
  {
    id: "society",
    number: 3,
    title: "Society",
    tags: ["Social Order & Cohesion", "Equality vs Hierarchy", "Class & Community"],
    image: "assets/images/art/ch3-beerstreet.jpg",
    caption: "Hogarth, Beer Street, 1751",
    blurb: "What holds us together: tradition, individual choice, or class and community?"
  },
  {
    id: "economy",
    number: 4,
    title: "The Economy",
    tags: ["Property & Ownership", "Free Market vs Intervention", "Wealth Distribution"],
    image: "assets/images/art/ch4-coalbrookdale.jpg",
    caption: "De Loutherbourg, Coalbrookdale by Night, 1801",
    blurb: "Who should own things, how free should markets be, and who gets what?"
  }
];

const QUESTIONS = [
  /* ---------------- Chapter 1: Human Nature ---------------- */
  {
    id: "q1", chapter: "nature",
    text: "Deep down, what are people like?",
    terms: ["human imperfection", "rationality", "fraternity", "malleable", "egoistical individualism"],
    options: [
      { id: "a", text: "Flawed: often selfish, fearful and in need of firm rules to keep them in line.", scores: { trad: 2, neocon: 1 }, echo: "Hobbes and the 'three imperfections' of human nature" },
      { id: "b", text: "Rational and self-interested. They know what's best for themselves and should be left to choose.", scores: { classical: 2, neolib: 1 }, echo: "Egoistical individualism (classical liberals and Rand)" },
      { id: "c", text: "Rational and capable of growth, but some need help to overcome disadvantage.", scores: { modern: 2, socdem: 1 }, echo: "J.S. Mill's developmental individualism" },
      { id: "d", text: "Naturally co-operative. It's a competitive, unequal system that makes people selfish.", scores: { marxist: 2, socdem: 1 }, echo: "Marx & Engels: human nature is shaped by nurture" }
    ]
  },
  {
    id: "q2", chapter: "nature",
    text: "Can we use reason to design a better society from scratch?",
    terms: ["pragmatism", "tradition", "empiricism", "rationalism", "veil of ignorance"],
    options: [
      { id: "a", text: "No. The world is too complex. Trust tradition and experience over clever theories.", scores: { trad: 2 }, echo: "Burke and Oakeshott: limited human intellect" },
      { id: "b", text: "Only individuals can reason about their own lives. No planner can know enough to run everyone's.", scores: { neolib: 2, classical: 1 }, echo: "Rand: rational self-interest (objectivism)" },
      { id: "c", text: "Yes. Imagine you didn't know your place in society: you'd design fair rules for everyone.", scores: { modern: 2 }, echo: "Rawls: the 'veil of ignorance'" },
      { id: "d", text: "Yes. Trained experts can plan society rationally and improve it step by step.", scores: { socdem: 2 }, echo: "Webb: guidance from a trained elite" }
    ]
  },
  {
    id: "q3", chapter: "nature",
    text: "Why are some people more successful than others?",
    terms: ["meritocracy", "natural hierarchy", "noblesse oblige", "equality of opportunity", "class"],
    options: [
      { id: "a", text: "Talent and hard work. They've earned their rewards.", scores: { neolib: 2, classical: 1 }, echo: "New Right meritocracy and economic incentives" },
      { id: "b", text: "Natural differences exist, but the fortunate have a duty to look after others.", scores: { trad: 2 }, echo: "One-Nation paternalism and noblesse oblige" },
      { id: "c", text: "Background and luck matter hugely, so society should level the playing field.", scores: { socdem: 2, modern: 1 }, echo: "Crosland: talents owe more to nature and nurture than merit" },
      { id: "d", text: "Class. The owners profit from the work of everyone else.", scores: { marxist: 2 }, echo: "Marx & Engels: exploitation and surplus value" }
    ]
  },

  /* ---------------- Chapter 2: The State ---------------- */
  {
    id: "q4", chapter: "state",
    text: "What is the main job of government?",
    terms: ["order", "minimal state", "enabling state", "positive freedom", "class oppression"],
    options: [
      { id: "a", text: "Keep order and security. Without order there is no freedom.", scores: { trad: 2, neocon: 1 }, echo: "Hobbes: the Leviathan prevents a 'war of every man against every man'" },
      { id: "b", text: "Protect us from violence, theft and fraud, and nothing more.", scores: { neolib: 2, classical: 1 }, echo: "Nozick: the minimal 'night watchman' state" },
      { id: "c", text: "Enable people to flourish through education, healthcare and welfare.", scores: { modern: 2, socdem: 1 }, echo: "Rawls and Beveridge: the enabling state" },
      { id: "d", text: "Today's state mainly protects the wealthy, so it needs to be replaced.", scores: { marxist: 2 }, echo: "Marx & Engels: the state as an instrument of class oppression" }
    ]
  },
  {
    id: "q5", chapter: "state",
    text: "How should big political change happen?",
    terms: ["change to conserve", "consent", "gradualism", "revolution", "constitutionalism"],
    options: [
      { id: "a", text: "Cautiously, mending what's broken and keeping what works.", scores: { trad: 2 }, echo: "Burke: 'change to conserve' by pruning and grafting" },
      { id: "b", text: "Within firm constitutional limits, with power resting on the consent of the people.", scores: { classical: 2, modern: 1 }, echo: "Locke: government by consent" },
      { id: "c", text: "Gradually, by winning elections and passing laws through Parliament.", scores: { socdem: 2 }, echo: "Webb: the 'inevitability of gradualness'" },
      { id: "d", text: "Through mass action. The system can't reform itself.", scores: { marxist: 2 }, echo: "Luxemburg: the spontaneous mass strike" }
    ]
  },
  {
    id: "q6", chapter: "state",
    text: "Crime is rising. What's the best response?",
    terms: ["law and order", "social justice", "harm principle", "civil liberties", "responsibility"],
    options: [
      { id: "a", text: "More police, tougher sentences and a return to traditional moral standards.", scores: { neocon: 2 }, echo: "Neo-conservatives: the 'strong state'" },
      { id: "b", text: "Tackle the root causes: poverty, poor housing and lack of opportunity.", scores: { socdem: 2, modern: 1 }, echo: "Social democracy: welfare and redistribution" },
      { id: "c", text: "Be tough on crime and on its causes: invest in skills, but expect responsibility in return.", scores: { thirdway: 2 }, echo: "Giddens and Blair: rights come with responsibilities" },
      { id: "d", text: "Protect civil liberties. The state must not grab more power, even to fight crime.", scores: { classical: 2, modern: 1 }, echo: "Mill: the harm principle. Acton: 'power tends to corrupt'" }
    ]
  },

  /* ---------------- Chapter 3: Society ---------------- */
  {
    id: "q7", chapter: "society",
    text: "Which statement best describes society?",
    terms: ["organic society", "atomism", "common good", "class conflict", "community"],
    options: [
      { id: "a", text: "A living organism that connects the dead, the living and those yet to be born.", scores: { trad: 2 }, echo: "Burke: society as a 'partnership' across generations" },
      { id: "b", text: "A collection of free individuals trading and choosing voluntarily.", scores: { neolib: 2, classical: 1 }, echo: "Rand: society is free individuals trading voluntarily" },
      { id: "c", text: "A community of individuals who share responsibility for the common good.", scores: { thirdway: 2, modern: 1 }, echo: "T.H. Green and Giddens: community and the common good" },
      { id: "d", text: "A society divided into classes with opposing interests.", scores: { marxist: 2 }, echo: "Marx & Engels: bourgeoisie vs proletariat" }
    ]
  },
  {
    id: "q8", chapter: "society",
    text: "Which kind of equality matters most?",
    terms: ["hierarchy", "formal equality", "equality of opportunity", "equality of outcome", "paternalism"],
    options: [
      { id: "a", text: "Hierarchy is natural, but those at the top owe duties to those below.", scores: { trad: 2 }, echo: "Disraeli: uniting the 'two nations'" },
      { id: "b", text: "Equal rights before the law. After that, let merit decide.", scores: { classical: 2, neolib: 1 }, echo: "Classical liberal formal equality" },
      { id: "c", text: "Real equality of opportunity, backed by anti-discrimination laws and good schools for all.", scores: { modern: 2, thirdway: 1 }, echo: "Wollstonecraft and Friedan: equal chances for women" },
      { id: "d", text: "Equality of outcome: close the gap between rich and poor.", scores: { marxist: 2, socdem: 1 }, echo: "Crosland's 'democratic equality' and Marx's classless society" }
    ]
  },
  {
    id: "q9", chapter: "society",
    text: "Your town is changing fast, with new cultures and lifestyles. What's your view?",
    terms: ["tradition", "tolerance", "harm principle", "social inclusion", "solidarity"],
    options: [
      { id: "a", text: "Shared traditions and moral standards hold us together and should be protected.", scores: { neocon: 2, trad: 1 }, echo: "Neo-conservatives: shared moral standards against permissiveness" },
      { id: "b", text: "Tolerance. People may live as they choose provided they harm no one else.", scores: { modern: 2, classical: 1 }, echo: "Mill: tolerance and the harm principle" },
      { id: "c", text: "Focus on inclusion and shared responsibility so everyone feels part of the community.", scores: { thirdway: 2 }, echo: "Third Way: social inclusion and community" },
      { id: "d", text: "Working people have more in common with each other than with the rich, whatever their background.", scores: { marxist: 2, socdem: 1 }, echo: "Luxemburg: class consciousness and solidarity" }
    ]
  },

  /* ---------------- Chapter 4: The Economy ---------------- */
  {
    id: "q10", chapter: "economy",
    text: "Who should own the railways, energy and water?",
    terms: ["free market", "mixed economy", "nationalisation", "common ownership", "public-private partnership"],
    options: [
      { id: "a", text: "Private companies. Competition makes them efficient.", scores: { neolib: 2, classical: 1 }, echo: "Thatcher: privatisation" },
      { id: "b", text: "Mostly private, but the government should steer the economy and support those who fall behind.", scores: { trad: 2, modern: 1 }, echo: "Macmillan: the One-Nation 'middle way'" },
      { id: "c", text: "Key industries in public ownership alongside a private sector.", scores: { socdem: 2 }, echo: "Attlee's government, 1945–51" },
      { id: "d", text: "All major industry owned in common and planned for need, not profit.", scores: { marxist: 2 }, echo: "Marx & Engels: common ownership of the means of production" },
      { id: "e", text: "Public–private partnerships that combine market dynamism with public investment.", scores: { thirdway: 2 }, echo: "Giddens: the 'new mixed economy'" }
    ]
  },
  {
    id: "q11", chapter: "economy",
    text: "Taxing the rich to pay for welfare is…",
    terms: ["self-ownership", "difference principle", "progressive taxation", "redistribution", "One Nation"],
    options: [
      { id: "a", text: "Wrong. It's coercion, like forced labour.", scores: { neolib: 2 }, echo: "Nozick: taxation is 'forced labour'. Rand: taxation is coercion" },
      { id: "b", text: "Fair, but only as far as it improves the position of the poorest.", scores: { modern: 2 }, echo: "Rawls: the difference principle" },
      { id: "c", text: "Essential. Progressive taxation builds a fairer society.", scores: { socdem: 2 }, echo: "Crosland: welfare and social justice" },
      { id: "d", text: "Sensible, because it prevents unrest and keeps the nation united.", scores: { trad: 2 }, echo: "One-Nation Conservatism: welfare to prevent unrest" },
      { id: "e", text: "A sticking plaster. The whole system needs replacing.", scores: { marxist: 2 }, echo: "Luxemburg: capitalism cannot be reformed" }
    ]
  },
  {
    id: "q12", chapter: "economy",
    text: "A recession pushes unemployment up to 3 million. The government should…",
    terms: ["laissez-faire", "Keynesianism", "supply-side", "social investment state", "capitalist crisis"],
    options: [
      { id: "a", text: "Cut taxes and red tape and let the market recover by itself.", scores: { neolib: 2, classical: 1 }, echo: "Adam Smith's 'invisible hand' and Thatcher's supply-side economics" },
      { id: "b", text: "Borrow and spend to boost demand and create jobs.", scores: { modern: 2, socdem: 1, trad: 1 }, echo: "Keynes (a liberal economist): demand management" },
      { id: "c", text: "Invest in training and skills: a hand up, not a handout.", scores: { thirdway: 2 }, echo: "Giddens: the social investment state" },
      { id: "d", text: "Treat it as evidence that crises are built into capitalism.", scores: { marxist: 2 }, echo: "Marx & Engels: the contradictions of capitalism" }
    ]
  }
];
