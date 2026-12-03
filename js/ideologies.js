/* =====================================================================
   RESULTS CONTENT: ideologies, strands, thinkers and key figures.
   Text is taken from the Core Political Ideas comparative matrices.
   ===================================================================== */

const IMG = "assets/images/people/";

const IDEOLOGIES = {
  conservatism: {
    name: "Conservatism",
    colour: "#2a4fd6",
    soft: "#dfe7ff",
    tagline: "Order • Tradition • Pragmatism",
    art: "assets/images/art/conservatism-haywain.jpg",
    artCaption: "Constable, The Hay Wain, 1821",
    music: "assets/audio/music/pomp-and-circumstance.mp3",
    summary: "Conservatives are cautious about human nature. They see people as imperfect in three ways: psychologically, morally and intellectually. They prize order, tradition and an organic society. The state's first job is stability, and change should be gradual ('change to conserve'). All conservatives back private property and enterprise. The big split is between One-Nation paternalism and the New Right.",
    exam: "To what extent do conservatives agree about the role of the state? You must use appropriate thinkers you have studied to support your answer and consider any differing views in your answer. (24 marks)",
    thinkers: [
      { id: "hobbes", name: "Thomas Hobbes", dates: "1588–1679", img: ["hobbes"], idea: "Humans are driven by a 'restless desire' for power. Only an absolute state, the Leviathan, prevents a 'war of every man against every man'." },
      { id: "burke", name: "Edmund Burke", dates: "1729–1797", img: ["burke"], idea: "Society is a 'partnership between those who are living, those who are dead and those who are to be born'. Reform by 'pruning and grafting', not abstract blueprints." },
      { id: "oakeshott", name: "Michael Oakeshott", dates: "1901–1990", img: ["oakeshott"], idea: "Human reason is too limited for grand theories, so we should trust experience. The office of government is 'merely to rule'." },
      { id: "rand", name: "Ayn Rand", dates: "1905–1982", img: ["rand"], idea: "Rational self-interest (objectivism) is the highest moral aim. A 'radical for capitalism' who called altruism artificial and taxation coercion." },
      { id: "nozick", name: "Robert Nozick", dates: "1938–2002", img: ["nozick"], idea: "Self-ownership means taxing for welfare is 'forced labour'. Only a minimal 'night watchman' state is legitimate." }
    ],
    figures: [
      { id: "disraeli", name: "Benjamin Disraeli", role: "PM 1868 & 1874–80", img: "disraeli", note: "Founder of One-Nation Conservatism: unite the 'two nations' of rich and poor." },
      { id: "macmillan", name: "Harold Macmillan", role: "PM 1957–63", img: "macmillan", note: "The 'middle way': a mixed economy, Keynesian management and welfare." },
      { id: "thatcher", name: "Margaret Thatcher", role: "PM 1979–90", img: "thatcher", note: "New Right: privatisation, monetarism and 'rolling back the state'." },
      { id: "reagan", name: "Ronald Reagan", role: "US President 1981–89", img: "reagan", note: "Thatcher's New Right ally: tax cuts, deregulation and free markets." },
      { id: "cameron", name: "David Cameron", role: "PM 2010–16", img: "cameron", note: "'Compassionate conservatism' and the 'Big Society'." }
    ]
  },

  liberalism: {
    name: "Liberalism",
    colour: "#f2840f",
    soft: "#ffeccf",
    tagline: "Liberty • Reason • Individualism",
    art: "assets/images/art/liberalism-orrery.jpg",
    artCaption: "Wright of Derby, A Philosopher Lecturing on the Orrery, c.1766",
    music: "assets/audio/music/la-marseillaise.mp3",
    summary: "Liberals are optimistic about rational, autonomous individuals of equal moral worth. They see the state as a 'necessary evil' that rests on consent and must be limited by a constitution. A good society is tolerant and meritocratic, and private property and markets protect freedom. Classical liberals want a minimal state. Modern liberals back an enabling state that widens positive freedom.",
    exam: "To what extent do liberals agree about human nature? You must use appropriate thinkers you have studied to support your answer and consider any differing views in your answer. (24 marks)",
    thinkers: [
      { id: "locke", name: "John Locke", dates: "1632–1704", img: ["locke"], idea: "Natural rights to life, liberty and property. Government rests on consent, and citizens may rebel if their rights are violated." },
      { id: "wollstonecraft", name: "Mary Wollstonecraft", dates: "1759–1797", img: ["wollstonecraft"], idea: "Women are just as rational as men. The law and a lack of education were holding them back." },
      { id: "mill", name: "John Stuart Mill", dates: "1806–1873", img: ["mill"], idea: "The harm principle: the state may only limit liberty to prevent harm to others. Defended tolerance, 'higher pleasures' and equality for women." },
      { id: "rawls", name: "John Rawls", dates: "1921–2002", img: ["rawls"], idea: "Behind a 'veil of ignorance' we would choose fairness. The 'difference principle': inequality is only just if it helps the poorest." },
      { id: "friedan", name: "Betty Friedan", dates: "1921–2006", img: ["friedan"], idea: "Social conditioning, 'the feminine mystique', kept women from equal careers and choices." }
    ],
    figures: [
      { id: "smith", name: "Adam Smith", role: "Economist, 1723–90", img: "smith", note: "The Wealth of Nations: a self-regulating free market and the 'invisible hand'." },
      { id: "green", name: "T.H. Green", role: "Philosopher, 1836–82", img: "green", note: "Father of modern liberalism: positive freedom and the common good." },
      { id: "lloydgeorge", name: "David Lloyd George", role: "PM 1916–22", img: "lloydgeorge", note: "The People's Budget of 1909 and the first state pensions." },
      { id: "beveridge", name: "William Beveridge", role: "Economist, 1879–1963", img: "beveridge", note: "The 1942 Beveridge Report against the 'five giants'." },
      { id: "keynes", name: "John Maynard Keynes", role: "Economist, 1883–1946", img: "keynes", note: "Keynesian demand management to beat slumps and mass unemployment." }
    ]
  },

  socialism: {
    name: "Socialism",
    colour: "#e3343f",
    soft: "#ffe0e0",
    tagline: "Equality • Collectivism • Common humanity",
    art: "assets/images/art/socialism-quartostato.jpg",
    artCaption: "Pellizza da Volpedo, Il Quarto Stato, 1901",
    music: "assets/audio/music/the-internationale.mp3",
    summary: "Socialists are optimistic about human nature: people are sociable and co-operative, bound by fraternity, and shaped by their social conditions. Class is society's deepest division. Capitalism creates exploitation and inequality, so wealth should be shared or commonly owned. Socialists disagree about how to change things: revolution (Marxism), parliamentary reform (social democracy) or accepting the market (the Third Way).",
    exam: "To what extent do socialists agree about the economy? You must use appropriate thinkers you have studied to support your answer and consider any differing views in your answer. (24 marks)",
    thinkers: [
      { id: "marx", name: "Karl Marx & Friedrich Engels", dates: "1818–83 & 1820–95", img: ["marx", "engels"], idea: "Historical materialism: class struggle drives history. Capitalism exploits workers' surplus value and will give way to a classless communist society." },
      { id: "webb", name: "Beatrice Webb", dates: "1858–1943", img: ["webb"], idea: "The 'inevitability of gradualness': an expanding state run by trained experts can deliver socialism peacefully." },
      { id: "luxemburg", name: "Rosa Luxemburg", dates: "1871–1919", img: ["luxemburg"], idea: "The capitalist state cannot be reformed. A spontaneous mass strike will build revolutionary class consciousness." },
      { id: "crosland", name: "Anthony Crosland", dates: "1918–1977", img: ["crosland"], idea: "The Future of Socialism: a Keynesian mixed economy, welfare and comprehensive schools to achieve 'democratic equality'." },
      { id: "giddens", name: "Anthony Giddens", dates: "born 1938", img: ["giddens"], idea: "The Third Way: a 'social investment state' that offers 'a hand up, not a handout'." }
    ],
    figures: [
      { id: "hardie", name: "Keir Hardie", role: "Labour founder, 1856–1915", img: "hardie", note: "First Labour leader, who brought working-class voices into Parliament." },
      { id: "attlee", name: "Clement Attlee", role: "PM 1945–51", img: "attlee", note: "Built the welfare state and the NHS, and nationalised key industries." },
      { id: "bevan", name: "Aneurin Bevan", role: "Health Minister 1945–51", img: "bevan", note: "Founded the NHS in 1948, free at the point of use." },
      { id: "blair", name: "Tony Blair", role: "PM 1997–2007", img: "blair", note: "New Labour and the Third Way: 'tough on crime, tough on the causes of crime'." },
      { id: "brown", name: "Gordon Brown", role: "PM 2007–10", img: "brown", note: "New Labour Chancellor: tax credits and public–private partnerships." }
    ]
  }
};

const STRANDS = {
  trad: {
    core: "conservatism", name: "Traditional / One-Nation Conservative",
    blurb: "You value order, tradition and a society that grows like a living organism. You accept hierarchy, but believe those at the top owe duties to everyone else (noblesse oblige). You prefer pragmatic, step-by-step change.",
    featured: ["burke", "oakeshott", "hobbes"], figures: ["disraeli", "macmillan", "cameron"]
  },
  neolib: {
    core: "conservatism", name: "New Right Neo-liberal",
    blurb: "You trust free markets, rational self-interest and self-reliance. You want the state 'rolled back' and taxes cut. Watch out: much of your thinking overlaps with classical liberalism, because the New Right borrowed it!",
    featured: ["rand", "nozick"], figures: ["thatcher", "reagan"]
  },
  neocon: {
    core: "conservatism", name: "New Right Neo-conservative",
    blurb: "You want a strong state that upholds law and order, shared moral standards and national identity, and you are wary of permissiveness. Hobbes would approve of your love of order.",
    featured: ["hobbes", "burke"], figures: ["thatcher", "reagan"]
  },
  classical: {
    core: "liberalism", name: "Classical Liberal",
    blurb: "You believe individuals are rational and self-reliant, with natural rights that need protecting. Government should be a minimal 'night watchman' resting on consent, and free markets should be left largely alone.",
    featured: ["locke", "mill"], figures: ["smith", "lloydgeorge"]
  },
  modern: {
    core: "liberalism", name: "Modern Liberal",
    blurb: "You believe people can grow and flourish, and that real freedom needs an enabling state: education, welfare and anti-discrimination laws to give everyone a fair chance (positive freedom).",
    featured: ["rawls", "mill", "wollstonecraft", "friedan"], figures: ["green", "beveridge", "keynes"]
  },
  marxist: {
    core: "socialism", name: "Revolutionary Socialist (Marxist)",
    blurb: "You see capitalism as exploitative and divided by class. Reform isn't enough: the system must be replaced by common ownership and, ultimately, a classless society.",
    featured: ["marx", "luxemburg"], figures: ["hardie"]
  },
  socdem: {
    core: "socialism", name: "Social Democrat",
    blurb: "You want to humanise capitalism rather than abolish it: a mixed economy, progressive taxes, a strong welfare state and gradual change through Parliament.",
    featured: ["crosland", "webb"], figures: ["attlee", "bevan"]
  },
  thirdway: {
    core: "socialism", name: "Third Way Socialist",
    blurb: "You accept the market and globalisation, but want the state to invest in people through education, skills and community, with rights balanced by responsibilities.",
    featured: ["giddens"], figures: ["blair", "brown"]
  }
};

const STRAND_ORDER = ["trad", "neolib", "neocon", "classical", "modern", "marxist", "socdem", "thirdway"];
