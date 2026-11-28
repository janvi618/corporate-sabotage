# Corporate Sabotage

A Halden Works learning game.

A walkable workplace learning game. Eight weeks into an AI rollout, six teams report reassuring progress. Visit their offices, inspect the evidence, and decide what would help the work move forward.

The game is a fictional simulation. Characters, situations, and scores illustrate possible consequences; they do not diagnose colleagues, establish sabotage, or predict real workplace outcomes.

## Play

Open the published GitHub Pages site to enter the 3D office. A visit takes approximately 12–18 minutes. The **conversation edition** is also available through the welcome screen or at `classic.html`.

- Explore six offices in any order, or use the floor plan to walk to one automatically.
- Investigate two of three available sources before choosing an explanation and an intervention.
- Encounter changing facts: each new visit includes three obstructive patterns and three genuine constraints behind similar updates.
- See the consequences in the room, useful-work score, and team-trust score.
- Finish with three targeted situations that test whether the lesson transfers.
- Download your field notes and revisit completed offices.

The game runs entirely in the browser. **No backend, API keys, account, package installation, or build step is required.** Its scripts, fonts, images, audio, and Three.js dependency are included here.

A recent desktop or mobile browser is recommended. The office uses WebGL 2 when available and a software graphics fallback when acceleration is unavailable. Compatibility mode keeps the office walkable with simpler lighting. The conversation edition provides another way to play.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Walk | W/A/S/D or arrow keys | On-screen thumbstick |
| Look | Drag the scene; optional mouse capture in settings | Drag the scene/look area |
| Investigate | Approach a person or source, then press E or click it | Approach and tap the interaction prompt |
| Floor plan | M or the Floor plan button | Floor plan button |
| Stop a guided walk | Movement keys, Escape, or Stop | Move the thumbstick or tap Stop |
| Close a dialog or release mouse capture | Escape | Close button |

Sound is optional. Settings include camera-motion controls, and the game respects the browser's reduced-motion preference.

## Saves and privacy

Progress and preferences are stored locally in the current browser using `localStorage`. The two editions maintain separate sessions. There is no game backend, central player database, or cloud save system. Clearing browser storage resets progress; private browsing or storage restrictions may prevent saving. Moving to another browser or website origin does not transfer an earlier save. Downloaded field notes are created locally.

GitHub Pages hosting is public: visitors can access the game and its published assets. Local browser progress is not part of the published repository.

## Publish with GitHub Pages

1. Create a repository named `corporate-sabotage` and put this folder's contents on its `main` branch.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and the **/docs** folder, then save.
5. Wait for the Pages deployment to finish and open the website link shown in those settings.

`docs/index.html` is the game entry point. `docs/.nojekyll` allows the static files to be served directly. No custom workflow or generated build is needed. Asset URLs and module imports are relative, so a project-site prefix such as `/repository-name/` works without changing the code. A GitHub repository may be public or private depending on the account's Pages support; the standard published Pages site is public.

See GitHub's [publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for the current setup options.

## Preview locally

From the repository root, start a static server with Python 3:

```bash
python3 -m http.server 8000 --directory docs
```

Open [http://localhost:8000/](http://localhost:8000/). Use a web server rather than opening `index.html` directly, because the office loads JavaScript modules.

## Run the checks

Tests use Node.js built-ins and need no dependencies. The suite was verified with Node.js 24.22.3; use Node.js 24 or later for the mixed browser ESM/CommonJS source files.

```bash
node --test tests/office.test.cjs tests/navigation.test.mjs tests/pages.test.mjs
node tests/game.test.cjs
```

The checks cover 46,080 combinations of scenario variants and room orders, saved-state integrity, clue limits, targeted review, scoring, collision-safe routes through the actual office, static asset paths under a repository prefix, and the conversation edition's learning loop.

## Files

| Path | Purpose |
| --- | --- |
| `docs/index.html` | Walkable office entry point |
| `docs/office*.js` | Office scene, people, interaction, navigation, rendering, and session state |
| `docs/cases.js` | Six scenarios, each with two evidence variants |
| `docs/classic.html` | Conversation edition |
| `docs/app.js`, `docs/engine.js` | Conversation edition interface and session state |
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
