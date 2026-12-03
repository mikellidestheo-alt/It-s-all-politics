# It's All Politics: Which Ideology Are You? 🎗️

A colourful personality quiz for **Edexcel A Level Politics (Core Political Ideas)**.
Students answer 12 questions across four themes (Human Nature, The State, Society, The Economy) and explain
each choice in a text box. They then get:

- their percentage split across **Conservatism, Liberalism and Socialism**
- their **ultimate ideology** and closest **strand** (e.g. One-Nation Conservative, Modern Liberal, Third Way)
- the five **Edexcel thinkers** and five **key figures** for that ideology
- a review of their own reasoning, with each answer linked to the thinker it echoes
- a practice 24-mark exam question

Students can **print / save their results as a PDF** or **copy them** into Google Classroom or Teams.
Answers stay on the student's own device. Nothing is sent or stored anywhere else.

## Play it

The quiz lives at:

**https://mikellidestheo-alt.github.io/It-s-all-politics/**

You can also download the repo and open `index.html` in a browser. No installation is needed.

## How the site is published

Every push to `main` runs the **Deploy to GitHub Pages** workflow (`.github/workflows/pages.yml`), which
publishes the quiz automatically. You can see each run under the repo's **Actions** tab, and re-run it
by hand from there (*Run workflow*).

If the first run fails at *Set up Pages* (GitHub sometimes won't let a workflow switch Pages on by itself):

1. On GitHub, open the repo, go to **Settings → Pages**.
2. Under *Build and deployment → Source*, choose **GitHub Actions**.
3. Go to **Actions → Deploy to GitHub Pages → Run workflow**. After a minute or two, the link above goes live.

## Editing the quiz

| I want to… | Edit this file |
|---|---|
| Change a question, an answer, or its scoring | `js/questions.js` |
| Change the chapter titles, pictures or blurbs | `js/questions.js` (the `CHAPTERS` list at the top) |
| Change the ideology summaries, thinkers, key figures or exam questions | `js/ideologies.js` |
| Change how long the explanation must be | `js/app.js`, the `MIN_WHY` line at the top (default 40 characters) |
| Change colours or fonts | `css/style.css`, the `:root` section at the top |

**How scoring works:** each answer gives points to one or two *strands*, e.g. `{ neolib: 2, classical: 1 }`.
The strands add up to the three core ideologies, and the percentages are each ideology's share of the student's total points.

| Strand key | Strand | Ideology |
|---|---|---|
| `trad` | Traditional / One-Nation | Conservatism |
| `neolib` | New Right: Neo-liberal | Conservatism |
| `neocon` | New Right: Neo-conservative | Conservatism |
| `classical` | Classical Liberalism | Liberalism |
| `modern` | Modern Liberalism | Liberalism |
| `marxist` | Marxism / Revolutionary Socialism | Socialism |
| `socdem` | Social Democracy | Socialism |
| `thirdway` | Third Way | Socialism |

Answer options are shuffled for every student and carry no ideology labels, so students can't game the quiz.

## Music and sound

| When | Track |
|---|---|
| Title screen | Haydn, *"The Lark" String Quartet*, 1st movement (Musopen String Quartet) |
| While answering | Bach, *Goldberg Variations: Aria* (Kimiko Ishizaka, piano) |
| Conservatism result | Elgar, *Pomp and Circumstance March No. 1* (Prince's Band, 1910) |
| Liberalism result | *La Marseillaise* (Sousa's Band, 1909) |
| Socialism result | *The Internationale* (1925 orchestral recording) |

The button-click, chime, gavel and fanfare sound effects are generated live by the browser. There's a 🔊/🔇 button
on every screen, and the quiz works fine with sound off.

To swap a track, replace the MP3 in `assets/audio/music/` with a file of the same name, or change the paths in
`js/app.js` (`MUSIC`) and `js/ideologies.js` (`music:`). Only use music you're allowed to share publicly. See `CREDITS.md`.

## Credits

All artwork, portraits, music and fonts are public domain or openly licensed. They are listed in
[`CREDITS.md`](CREDITS.md) and on the in-game **credits** page (`credits.html`).

## Files

```
index.html            the quiz page
credits.html          image, music and font credits
css/                  styles (style.css) and font loading (fonts.css)
js/questions.js       QUESTION BANK + chapters
js/ideologies.js      ideologies, strands, thinkers, key figures
js/app.js             quiz engine (flow, scoring, results, sound, confetti)
assets/images/art     public-domain paintings
assets/images/people  thinker and politician portraits
assets/audio/music    music tracks
assets/fonts          Fraunces, Nunito, Caveat (SIL Open Font Licence)
tools/credits-data    licence metadata used to build the credits page
.github/workflows     pages.yml publishes the site to GitHub Pages
```
