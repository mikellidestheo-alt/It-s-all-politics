# "Which Ideology Are You?" — Core Political Ideas Quiz

A personality-style quiz for Edexcel A Level Politics (Component 1: Core Political Ideas), built from the
*Core Political Ideas: Comparative Matrices* sheet. Students answer multiple-choice questions, justify each
answer in a short text box, and finish with a percentage breakdown across **Conservatism, Liberalism and
Socialism**, their "ultimate" ideology (and strand), and the key thinkers and figures linked to it.

---

## 1. Overview

| Decision | Choice | Why |
|---|---|---|
| Platform | Static website (HTML, CSS, plain JavaScript) | No server, no logins, nothing to install. Works on Chromebooks, iPads and phones. |
| Hosting | GitHub Pages from this repo | Free. Live at `https://mikellidestheo-alt.github.io/It-s-all-politics/` |
| Editing | All questions and results text in two data files | You can change wording or add questions without touching the code. |
| Student data | Stays in the browser, nothing is sent or stored | No GDPR issues. Students print/save a PDF or copy results to hand in. |
| Look | Matches the matrix sheet: navy header, Conservatism blue, Liberalism orange, Socialism red, serif headings | Students link the quiz to their revision sheet straight away. |

---

## 2. Student journey (screens)

1. **Title screen** — game title, background artwork, optional first name (only used on the printout), music toggle, *Start*.
2. **How it works** — "There are no right answers. Pick what you actually believe, then explain why using key terms."
3. **Four chapters**, one per matrix, each opening with a short title card:
   - Chapter 1: *Human Nature* (Optimism vs Pessimism • Rationality • Individual vs Collective)
   - Chapter 2: *The State* (Role & Scope • Legitimacy & Authority • Interventionism)
   - Chapter 3: *Society* (Social Order & Cohesion • Equality vs Hierarchy • Class & Community)
   - Chapter 4: *The Economy* (Property & Ownership • Free Market vs Intervention • Wealth Distribution)
4. **Question screen** (×12, three per chapter):
   - Question as a plain-English scenario or statement
   - 4–5 options, **shuffled each time** and **with no ideology labels**, so students can't game it
   - "Explain your choice" text box, required, with a minimum length (default 40 characters, adjustable)
   - Progress bar, *Back* / *Next*
5. **Results screen**
   - **Animated bar chart**: % Conservatism / % Liberalism / % Socialism
   - **Your ultimate ideology** card: core ideology and closest strand, e.g. *"You are a Modern Liberal"*, with a 2–3 sentence summary taken from the sheet
   - **Runner-up** line, e.g. *"…with strong Social Democratic leanings"*. Near-ties get *"You're torn between…"*
   - **Key thinkers** cards: portrait, name, one-line idea from the sheet
   - **Key figures** cards: politicians who represent that ideology
   - **Your reasoning review**: every question with the student's choice, the strand and thinker it echoes, and their explanation (this is the AO2 learning moment)
   - **Exam link**: one essay-style question for that ideology, e.g. *"To what extent do conservatives agree on the role of the state?"*
   - Buttons: **Print / Save as PDF**, **Copy results** (to paste into Google Classroom / Teams), **Play again**, **See all ideologies**

---

## 3. Scoring model

Each option awards points to one or two **strands**. Strand points add up to a total for each **core ideology**.

| Core ideology | Strands scored |
|---|---|
| Conservatism | Traditional / One-Nation • New Right (Neo-liberal) • New Right (Neo-conservative) |
| Liberalism | Classical • Modern |
| Socialism | Marxism / Revolutionary • Social Democracy • Third Way |

- An option gives the primary strand **2 points** and, where the sheet shows overlap, a secondary strand **1 point**.
  For example, "minimal night-watchman state" scores Classical Liberal 2 and Neo-liberal 1. That overlap is
  intentional: it reproduces the classical liberal influence on the New Right that the sheet describes.
- `% ideology = ideology points ÷ total points × 100`, rounded so the three figures add to 100.
- **Ultimate ideology** = highest core %. **Strand** = highest-scoring strand inside that ideology.
- Tie rule: if the top two are within 5 percentage points, show "torn between" text.
- Balance check before launch: each ideology must be able to reach roughly the same maximum score across the 12 questions.

---

## 4. Draft question bank (for your review)

Tags in [brackets] are hidden from students. Option order is shuffled in the game.

### Chapter 1 — Human Nature
**Q1. Deep down, what are people like?**
- A. Flawed: often selfish, fearful and in need of firm rules to keep them in line. [Trad Con 2, Neo-con 1]
- B. Rational and self-interested. They know what's best for themselves and should be left to choose. [Classical Lib 2, Neo-lib 1]
- C. Rational and capable of growth, but some need help to overcome disadvantage. [Modern Lib 2, Social Dem 1]
- D. Naturally co-operative. It's a competitive, unequal system that makes people selfish. [Marxism 2, Social Dem 1]

**Q2. Can we use reason to design a better society from scratch?**
- A. No. The world is too complex. Trust tradition and experience over clever theories. [Trad Con 2] *(Burke, Oakeshott)*
- B. Only individuals can reason about their own lives. No planner can know enough to run everyone's. [Classical Lib 1, Neo-lib 2] *(Rand)*
- C. Yes. Imagine you didn't know your place in society: you'd design fair rules for everyone. [Modern Lib 2] *(Rawls)*
- D. Yes. Trained experts can plan society rationally and improve it step by step. [Social Dem 2] *(Webb)*

**Q3. Why are some people more successful than others?**
- A. Talent and hard work. They've earned their rewards. [Neo-lib 2, Classical Lib 1]
- B. Natural differences exist, but the fortunate have a duty to look after others. [Trad/One-Nation 2] *(noblesse oblige)*
- C. Background and luck matter hugely, so society should level the playing field. [Modern Lib 1, Social Dem 2] *(Crosland)*
- D. Class. The owners profit from the work of everyone else. [Marxism 2] *(Marx & Engels)*

### Chapter 2 — The State
**Q4. What is the main job of government?**
- A. Keep order and security. Without order there is no freedom. [Trad Con 2, Neo-con 1] *(Hobbes)*
- B. Protect us from violence, theft and fraud, and nothing more. [Classical Lib 1, Neo-lib 2] *(Nozick)*
- C. Enable people to flourish through education, healthcare and welfare. [Modern Lib 2, Social Dem 1] *(Beveridge, Rawls)*
- D. Today's state mainly protects the wealthy, so it needs to be replaced. [Marxism 2] *(Marx, Luxemburg)*

**Q5. How should big political change happen?**
- A. Cautiously, mending what's broken and keeping what works ("change to conserve"). [Trad/One-Nation 2] *(Burke: pruning and grafting)*
- B. Within firm constitutional limits, with power resting on the consent of the people. [Classical Lib 2, Modern Lib 1] *(Locke)*
- C. Gradually, by winning elections and passing laws through Parliament. [Social Dem 2] *(Webb: "inevitability of gradualness")*
- D. Through mass action. The system can't reform itself. [Marxism 2] *(Luxemburg)*

**Q6. Crime is rising. What's the best response?**
- A. More police, tougher sentences and a return to traditional moral standards. [Neo-con 2]
- B. Tackle the root causes: poverty, poor housing and lack of opportunity. [Social Dem 2, Modern Lib 1]
- C. Be tough on crime and on its causes: invest in skills, but expect responsibility in return. [Third Way 2]
- D. Protect civil liberties. The state must not grab more power, even to fight crime. [Classical Lib 2, Modern Lib 1] *(Mill, harm principle)*

### Chapter 3 — Society
**Q7. Which statement best describes society?**
- A. A living organism that connects the dead, the living and those yet to be born. [Trad Con 2] *(Burke)*
- B. A collection of free individuals trading and choosing voluntarily. [Neo-lib 2, Classical Lib 1] *(Rand)*
- C. A community of individuals who share responsibility for the common good. [Modern Lib 1, Third Way 2] *(T.H. Green, Giddens)*
- D. A society divided into classes with opposing interests. [Marxism 2] *(Marx & Engels)*

**Q8. Which kind of equality matters most?**
- A. Hierarchy is natural, but those at the top owe duties to those below. [Trad/One-Nation 2] *(Disraeli)*
- B. Equal rights before the law. After that, let merit decide. [Classical Lib 2, Neo-lib 1]
- C. Real equality of opportunity, backed by anti-discrimination laws and good schools for all. [Modern Lib 2, Third Way 1] *(Wollstonecraft, Friedan)*
- D. Equality of outcome: close the gap between rich and poor. [Social Dem 1, Marxism 2] *(Crosland, Marx)*

**Q9. Your town is changing fast, with new cultures and lifestyles. Your view?**
- A. Shared traditions and moral standards hold us together and should be protected. [Neo-con 2, Trad Con 1]
- B. Tolerance. People may live as they choose provided they harm no one else. [Classical Lib 1, Modern Lib 2] *(Mill)*
- C. Focus on inclusion and shared responsibility so everyone feels part of the community. [Third Way 2]
- D. Working people have more in common with each other than with the rich, whatever their background. [Marxism 2, Social Dem 1]

### Chapter 4 — The Economy
**Q10. Who should own railways, energy and water?**
- A. Private companies. Competition makes them efficient. [Neo-lib 2, Classical Lib 1]
- B. Mostly private, but the government should steer the economy and support those who fall behind. [One-Nation 2, Modern Lib 1] *(Macmillan, "middle way")*
- C. Key industries in public ownership alongside a private sector. [Social Dem 2] *(Attlee 1945–51)*
- D. All major industry owned in common and planned for need, not profit. [Marxism 2]
- E. Public–private partnerships that combine market dynamism with public investment. [Third Way 2] *(Giddens)*

**Q11. Taxing the rich to pay for welfare is…**
- A. Wrong. It's coercion, like forced labour. [Neo-lib 2] *(Nozick, Rand)*
- B. Fair, but only as far as it improves the position of the poorest. [Modern Lib 2] *(Rawls: difference principle)*
- C. Essential. Progressive taxation builds a fairer society. [Social Dem 2] *(Crosland)*
- D. Sensible, because it prevents unrest and keeps the nation united. [One-Nation 2]
- E. A sticking plaster. The whole system needs replacing. [Marxism 2]

**Q12. A recession pushes unemployment to 3 million. The government should…**
- A. Cut taxes and red tape and let the market recover by itself. [Neo-lib 2, Classical Lib 1] *(Thatcher, Smith)*
- B. Borrow and spend to boost demand and create jobs. [Modern Lib 2, Social Dem 1, One-Nation 1] *(Keynes)*
- C. Invest in training and skills: "a hand up, not a handout". [Third Way 2] *(Giddens)*
- D. Treat it as evidence that crises are built into capitalism. [Marxism 2]

---

## 5. Results content (end screen)

### Thinkers (the 15 prescribed by Edexcel, as on the sheet)
| Conservatism | Liberalism | Socialism |
|---|---|---|
| Thomas Hobbes | John Locke | Karl Marx & Friedrich Engels |
| Edmund Burke | Mary Wollstonecraft | Beatrice Webb |
| Michael Oakeshott | John Stuart Mill | Rosa Luxemburg |
| Ayn Rand | John Rawls | Anthony Crosland |
| Robert Nozick | Betty Friedan | Anthony Giddens |

Each card shows the thinker's one-line idea from the matrix, e.g. *Burke: "partnership between those who are living, those who are dead and those who are to be born"*.

### Key figures
| Conservatism | Liberalism | Socialism |
|---|---|---|
| Benjamin Disraeli (One-Nation) | Adam Smith (classical economics) | Clement Attlee (Social Democracy) |
| Harold Macmillan ("middle way") | William Beveridge ("five giants") | Aneurin Bevan (NHS) |
| Margaret Thatcher (New Right) | John Maynard Keynes (demand management) | Keir Hardie (Labour founder) |
| Ronald Reagan (New Right) | T.H. Green (modern liberalism) | Tony Blair (Third Way) |
| David Cameron ("compassionate conservatism") | William Gladstone / Lloyd George | Gordon Brown (Third Way) |

On the results screen, the strand decides which thinkers appear first. A Neo-liberal sees Rand, Nozick and Thatcher first; a One-Nation Conservative sees Burke, Disraeli and Macmillan first.

---

## 6. File structure

```
index.html              – page shell, all screens
css/style.css           – theme (sheet colours, serif headings, animations)
js/questions.js         – QUESTION BANK (edit this to change questions/scoring)
js/ideologies.js        – results text, strands, thinkers, figures, exam questions
js/app.js               – quiz flow, shuffling, scoring, results, print/copy
assets/images/          – backgrounds, chapter art, thinkers/, figures/
assets/audio/           – music/ and sfx/
CREDITS.md              – licence + attribution for every image and sound
README.md               – how to play, edit questions, and deploy
```

---

## 7. Images (all free to use in a public repo)

> Rule: only **public domain (PD)**, **CC0**, **CC BY** or **CC BY-SA** files, all listed in `CREDITS.md`.
> Main source: **Wikimedia Commons** (check the licence box on each file page before downloading).

### Backgrounds and chapter art (public-domain paintings)
| Where | Artwork | Why it fits |
|---|---|---|
| Title screen | *The House of Commons, 1793–94*, Karl Anton Hickel (National Portrait Gallery) | Pitt addressing a packed Commons; sets the Westminster mood |
| Conservatism result | *The Hay Wain*, John Constable (1821) | Rural England, continuity, tradition, the "organic" nation |
| Liberalism result | *A Philosopher Lecturing on the Orrery*, Joseph Wright of Derby (c.1766) | The Enlightenment: reason, science, the rational individual |
| Liberalism (alt.) | *Liberty Leading the People*, Delacroix (1830) | Liberty and the 1830 liberal revolution |
| Socialism result | *Il Quarto Stato* (The Fourth Estate), Pellizza da Volpedo (1901) | Workers marching together: solidarity, the collective |
| Socialism (alt.) | Walter Crane's labour-movement prints, e.g. *The Workers' Maypole* (1894) | Classic British socialist art |
| Ch.1 Human Nature | Frontispiece of Hobbes's *Leviathan* (1651) | The iconic body-of-the-sovereign image |
| Ch.2 The State | Big Ben / Palace of Westminster (CC photo) | The state and Parliament |
| Ch.3 Society | Victorian street scene / Hogarth's *Beer Street & Gin Lane* (PD) | Social order, class, community |
| Ch.4 The Economy | Adam Smith's *Wealth of Nations* title page, or an industrial-revolution painting such as *Coalbrookdale by Night* (de Loutherbourg, 1801) | Markets, industry, capital and labour |

### Portraits
| Status | People |
|---|---|
| **Public domain**: easy | Hobbes, Burke, Locke, Wollstonecraft (Opie portrait), J.S. Mill, Marx, Engels, Beatrice Webb, Luxemburg, Adam Smith, Disraeli, Gladstone, Lloyd George, Keir Hardie, Reagan (US govt. portrait), Friedan (1960 Library of Congress photo), Rand (1943 photo) |
| **Open licence, credit needed** | Thatcher (CC BY-SA, Chris Collins / Thatcher Foundation), Cameron (Open Government Licence official portrait), Blair, Attlee (check each file's licence) |
| **Probably no free image** | Oakeshott, Nozick, Rawls, Crosland, Giddens (check Commons first) |

**Fallback for missing portraits:** a styled "trading card" in the ideology colour showing the thinker's initials and a
silhouette. It looks deliberate rather than missing. Applying one card style to every thinker also keeps the screen consistent.
You could also add your own drawings or student artwork.

---

## 8. Music and sound

> **Copyright warning:** modern songs (e.g. *Things Can Only Get Better*) **cannot** go in a public repo. A piece being
> old doesn't make the **recording** free. Use recordings marked PD/CC0 (Musopen, US military bands on Wikimedia Commons)
> or CC BY tracks (Kevin MacLeod / incompetech.com, credit required). Avoid Pixabay files in the repo: its licence
> forbids redistributing files as stand-alone downloads.

| Moment | Suggestion | Source / licence |
|---|---|---|
| Title screen | Handel, *Zadok the Priest* (opening build-up), or Elgar, *Pomp and Circumstance March No. 1* | PD recordings on Musopen / Wikimedia Commons (US Marine Band recordings are PD) |
| Question loop (quiet, thinking) | Kevin MacLeod: "Deliberate Thought", "Thinking Music" or "Investigations" (loopable, unobtrusive) | incompetech.com, CC BY 4.0 (credit in CREDITS.md) |
| Chapter title cards | Short timpani roll or a single Big Ben chime | Freesound.org, filter by **CC0** |
| Result: Conservatism | Elgar, *Land of Hope and Glory* (P&C No. 1 trio) or Holst, *I Vow to Thee, My Country* (Jupiter theme) | PD recordings, Musopen / Commons |
| Result: Liberalism | Beethoven, *Ode to Joy* (Symphony No. 9): Enlightenment, freedom, liberal internationalism | Musopen PD recording |
| Result: Socialism | *The Internationale* (Marxist) or *The Red Flag* (Labour, UK) | PD/CC recordings on Wikimedia Commons |
| SFX | Click/select, paper rustle on Next, **gavel** on submit, short fanfare on results | Freesound.org (CC0) |

**Audio behaviour:** browsers block autoplay, so music starts when the student presses *Start*. A 🔊/🔇 toggle is always visible,
the volume is low by default, and the setting is remembered. The game works fully on mute, which suits silent classrooms.

---

## 9. Build phases

1. **Content sign-off.** You review section 4 (wording, tags, any missing strand). *(Next step.)*
2. **Core quiz.** Screens, shuffling, required explanations, progress bar, back/next.
3. **Results.** Scoring, chart, ultimate ideology and strand, thinkers and figures, reasoning review, print/copy.
4. **Theme and assets.** Sheet colours, artwork, portraits/cards, music, SFX, `CREDITS.md`.
5. **Launch.** Enable GitHub Pages, then test on school devices (Chromebook, iPad, phone), with the school web filter, and with sound off.

## 10. Possible extras (later)
- **Teacher mode:** a code that shows the hidden strand tags, for discussing questions in class.
- **"Explore all ideologies"** page, to use as a revision tool.
- **Class results:** an optional Google Form link at the end so students submit their % and explanations.
- **Extension:** extra rounds on the optional ideologies (e.g. feminism, nationalism, ecologism).

---

## 11. Build notes (what changed from this plan)
- **Built.** See `README.md` for how to play, edit and publish.
- **Scoring balance:** Q12B now gives Modern Liberal 2 points (Keynes was a liberal), so Liberalism's maximum score is closer to the other two.
- **Music:**
  - Title: "Carefree" (Kevin MacLeod) for a light, fun start.
  - Questions: "The Logic of Keys" (supplied by the quiz author; replaced "Deliberate Thought").
  - Conservatism: Elgar's *Pomp and Circumstance No. 1* (1910 recording).
  - Liberalism: *La Marseillaise* (1909): liberty and the revolutions that inspired liberal thought. No public-domain *Ode to Joy* recording could be downloaded.
  - Socialism: *The Internationale* (1925).
  - Sound effects are generated in the browser, so they need no audio files.
- **Portraits:** free images exist for all 15 Edexcel thinkers and the key figures, so no fallback cards were needed.
- **Extras added:** clickable "power words" under each explanation box; a "counting the votes" ballot-box animation; an election-rosette result; confetti; progress saved on the device if the page is refreshed.
