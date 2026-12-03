# Corporate Sabotage

A Halden Works learning game.

A walkable workplace learning game. Eight weeks into an AI rollout, six teams report reassuring progress. Visit their offices, inspect the evidence, and decide what would help the work move forward.

The game is a fictional simulation. Characters, situations, and scores illustrate possible consequences; they do not diagnose colleagues, establish sabotage, or predict real workplace outcomes.

## ▶ Play now

**[Play Corporate Sabotage](https://janvi618.github.io/corporate-sabotage/)** — opens in any modern browser. No download, account, or install.

(If the link shows a 404, the website hasn't been switched on yet. See [Put the game online](#put-the-game-online) — it takes about two minutes.)

**What to expect:** about 12–18 minutes. The visit opens on the sponsor's message on the lobby screen: the board meets at four, and every team says it is on track. You walk a 3D office and visit six teams in any order. In each office you read the evidence, decide what's really going on, and choose what would help. Or you pull rank, and leave with a number. Halfway through, the sponsor reacts to your score so far. At the end you answer to the sponsor for what you did, and get a result you can save or share.

**Choose a scenario.** The welcome screen has a *Choose a scenario* menu. Each scenario puts the same six colleagues and the same six behaviour patterns inside a different company initiative:

| Scenario | Direct link |
| --- | --- |
| AI rollout (the original) | [Play](https://janvi618.github.io/corporate-sabotage/) |
| ERP migration | [Play](https://janvi618.github.io/corporate-sabotage/?scenario=erp-migration) |
| Return to office | [Play](https://janvi618.github.io/corporate-sabotage/?scenario=return-to-office) |
| Reorganization | [Play](https://janvi618.github.io/corporate-sabotage/?scenario=reorganization) |
| Merger integration | [Play](https://janvi618.github.io/corporate-sabotage/?scenario=merger-integration) |

Each scenario saves its progress separately, so switching never erases another one.

**Prefer not to walk around in 3D?** Choose *"Prefer the conversation edition?"* on the welcome screen for the same game as a simple point-and-click conversation.

**Quick controls:** walk with **W / S** or the up and down arrows, turn with **A / D** or the left and right arrows, drag to look around, press **E** to talk to someone, press **M** for a floor plan that can walk you to any office automatically. On a phone or tablet, use the on-screen thumbstick and tap the prompts.

The game is a fictional simulation. Characters, situations, and scores illustrate possible consequences; they do not diagnose colleagues, establish sabotage, or predict real workplace outcomes.

## Put the game online

You only do this once. GitHub hosts the game for free as a website ("GitHub Pages").

1. On the repository page on GitHub, click **Settings** (top bar), then **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main**, and for the folder choose **/docs** (choosing **/ (root)** also works). Click **Save**.
4. Wait a minute or two, then refresh the page. GitHub shows your link at the top, normally `https://<your-username>.github.io/corporate-sabotage/`.

Share that link with anyone you want to play. Every change you push to `main` updates the site automatically.

## Play on your own computer (optional)

Only needed if you want to try changes before publishing. With Python 3 installed, run this from the repository folder:

```bash
python3 -m http.server 8000 --directory docs
```

Then open [http://localhost:8000/](http://localhost:8000/). (Double-clicking `index.html` won't work: browsers block the 3D office's scripts when a page is opened straight from disk.)

## How a visit works

Useful work and team trust pull against each other. These rules are the same in every scenario and in both editions.

| | What happens |
| --- | --- |
| **Sources** | Each office offers two of its three sources for free. You can press for the third, and it costs 6 trust. |
| **Pull rank** | Any office can be closed with an order instead of a decision: 20 points of useful work at once, on paper, for 15 trust. No reading needed. |
| **Guarded offices** | Below 45 trust, an office you have not started offers one free source instead of two, and its lead answers more carefully. |
| **A carried detail** | Something one person says on your way out unlocks an extra, free question in another office. |
| **The midpoint** | After the third office the sponsor reacts to your number. A source you left unopened comes back, and you may go back on that decision once, for 4 trust. Three strong offices earn a good word instead: the next office opens everything. |
| **The sponsor** | In the boardroom you choose which office to put first, answer for your weakest one, and handle one new situation. Honest answers cost a little work; convenient ones cost trust. |
| **The count** | Work that was only ordered holds in proportion to the trust you have left. At 40% trust, 40% of it holds. |
| **Your result** | A title such as *The Quiet Architect* or *The Compliance Enforcer*, a card to save or share, and three hints about what this visit never showed you. |

## More about the game

- Each new visit shuffles the facts: three teams show obstructive patterns and three face genuine constraints behind similar updates, so replays differ.
- The guided walk from the Floor plan ends at the desk with the prompt showing. Press **E** on the way and the conversation opens as you arrive.
- The game runs entirely in the browser. Its scripts, fonts, images, audio, and Three.js 3D library are all included; nothing else is downloaded.
- A recent desktop or mobile browser is recommended. The office uses WebGL 2 when available and a software graphics fallback otherwise. If neither is available, the game switches to compatibility mode on its own, which keeps the office walkable with simpler lighting.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Walk | W/S or up/down arrows | Thumbstick up/down |
| Turn | A/D or left/right arrows | Thumbstick left/right |
| Look | Drag the scene; optional mouse capture in settings | Drag the scene/look area |
| Investigate | Approach a person or source, then press E or click it. Inside an office, E always reaches its lead | Approach and tap the interaction prompt |
| Floor plan | M or the Floor plan button | Floor plan button |
| Stop a guided walk | Movement keys, Escape, or Stop | Move the thumbstick or tap Stop |
| Close a dialog or release mouse capture | Escape | Close button |

Sound is optional. Settings include camera-motion controls, and the game respects the browser's reduced-motion preference.

## Make your own scenario pack

A scenario pack is one file, `docs/scenarios/<name>.js`, that holds all of a scenario's writing: the six cases, the 3D room text, the finale, and the conversation edition's wording. The people, their artwork, and the room props stay the same, so each person keeps their behaviour pattern:

| Person | Pattern |
| --- | --- |
| Yuki Tanabe | The moving date |
| Dee Okafor | The handoff nobody owns |
| Martin Halloran | The review that never ends |
| Tomasz Wieczorek | Knowledge in one head |
| Carla Benítez | The plan that keeps growing |
| Priya Raman | Activity instead of change |

The easiest way to make one is to ask Claude Code, for example: *“Add a scenario pack for our customer-service consolidation, following the existing packs in docs/scenarios/ and passing tests/scenarios.test.cjs.”* To make one by hand:

1. Copy an existing pack in `docs/scenarios/` to a new file with a lowercase, hyphenated name, such as `docs/scenarios/pricing-change.js`, and rewrite its text. Two short pieces sit in `SCENARIO_TEXT`: `hook` is the sponsor's three-line message on the lobby screen and three lines overheard in the corridor, and `link` is the detail one person passes on about another's office (`tell`), the question it unlocks there (`ask`), and one reply for each version of that office (`answers`). Write each `mission` as one plain sentence: an order quotes it.
2. Add a line for it to the `PACKS` list in `docs/scenario.js` (id, title, one-sentence tagline). Its id must match the file name.
3. Run the pack check below. It confirms every field is filled in, each case has one supported explanation and one strong action, and each action keeps the original's score effects, so endings stay equally reachable. It then plays all 64 combinations of every pack in both editions, with a mix of careful decisions, orders and reopened offices.

```bash
node --test tests/scenarios.test.cjs
```

The check confirms structure and balance, not good writing: read each case once to confirm its evidence actually supports the right explanation.

## Saves and privacy

Progress and preferences are stored locally in the current browser using `localStorage`. The two editions maintain separate sessions. There is no game backend, central player database, or cloud save system. A visit saved before the rules above were added cannot be continued; the game starts a fresh one. Clearing browser storage resets progress; private browsing or storage restrictions may prevent saving. Moving to another browser or website origin does not transfer an earlier save. Downloaded field notes are created locally.

GitHub Pages hosting is public: visitors can access the game and its published assets. Local browser progress is not part of the published repository.

No analytics service is included, and nothing about a visit leaves the browser unless you switch tracking on yourself (next section).

## See where players drop off (optional)

The game announces four events and nothing else. They contain no names, answers or typed text. Every event also carries `scenario` and `edition` (`3d` or `conversation`).

| Event | Sent when | Details |
| --- | --- | --- |
| `scenario_started` | A new visit begins | which scenario and which edition |
| `room_completed` | An office is decided | `room` (1–6, in the order visited), `office` (1–6 on the floor plan), `result` |
| `boardroom_completed` | The sponsor conversation ends | `outcome`, `title` |
| `replay_or_share_clicked` | A player starts again or shares | `action` (`replay`, `save_card`, `copy`, `share`, `notes`) |

To collect them, sign up for an analytics service and paste its snippet into the `<head>` of both `docs/index.html` and `docs/classic.html`. Plausible, Umami, PostHog and Google Analytics are picked up automatically by `docs/analytics.js`; nothing else needs to change. For example, with Plausible:

```html
<script defer data-domain="your-site.github.io" src="https://plausible.io/js/script.js"></script>
```

If you switch tracking on, say so on your site, and check what your provider and your local rules require. To test without a provider, play a visit and type `trackLog` in the browser console.

## Run the checks

Tests use Node.js built-ins and need no dependencies. The suite was verified with Node.js 22 and 24; use Node.js 22 or later for the mixed browser ESM/CommonJS source files.

```bash
node --test tests/office.test.cjs tests/navigation.test.mjs tests/pages.test.mjs tests/scenarios.test.cjs
node tests/game.test.cjs
```

The checks cover 46,080 combinations of scenario variants and room orders played with a mix of careful decisions, orders, pressed sources and reopened offices; saved-state integrity; source limits and guarded offices; the midpoint; the sponsor conversation and the final count; result titles; collision-safe routes through the actual office and where a guided walk ends; static asset paths under a repository prefix; and the conversation edition's flow.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Forwards visitors to `docs/`, so either Pages folder setting works |
| `docs/index.html` | Walkable office entry point |
| `docs/office*.js` | Office scene, people, interaction, navigation, rendering, and session state |
| `docs/stakes.js` | The rules both editions share (sources, pulling rank, the midpoint, the sponsor, the count) and their wording |
| `docs/result-card.js` | Draws the result card that players save or share |
| `docs/analytics.js` | The four optional funnel events |
| `docs/cases.js`, `docs/office-missions.js` | The default AI-rollout story: six cases, each with two evidence variants, and the 3D room text |
| `docs/scenario.js` | Scenario list, the default story's wording, and the loader that applies `?scenario=` |
| `docs/scenarios/` | Additional scenario packs |
| `docs/classic.html` | Conversation edition |
| `docs/app.js`, `docs/engine.js` | Conversation edition interface, and its one-office-at-a-time flow over the shared session |
| `docs/assets/` | Included portraits, animation clips, ambience, and fonts |
| `docs/vendor/` | Included Three.js source and license |
| `tests/` | Automated behavioral and portability checks |

Edit these files directly. There is no generated build to keep in sync.

## Attribution and licenses

The original illustrated world and animation came from the supplied source film. The game adds a walkable office, fictional scenarios, explanatory feedback, and learning checks. Its historical starting point is the OSS *Simple Sabotage Field Manual* (1944); the modern six-pattern grouping and scenarios are interpretations, not quotations.

- [CIA: The Art of Simple Sabotage](https://www.cia.gov/stories/story/the-art-of-simple-sabotage/)
- [Original manual](https://upload.wikimedia.org/wikipedia/commons/c/c1/Simple_Sabotage_Field_Manual.pdf), especially printed pages 28–31
- Three.js: [included MIT license](docs/vendor/THREE-LICENSE.txt)
- Open Sans and P052/URW Base 35: [included font notices and license text](docs/assets/font-licenses.txt)

Third-party notices are preserved with their files. This repository does not assign a new license to the original game, writing, illustrations, or audio; those materials are not automatically covered by the Three.js or font licenses.
