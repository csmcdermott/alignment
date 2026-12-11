# Care under pressure: brief for clip builders

Every clip builder reads this before starting. `PLUGIN` is the installed Matinee plugin (0.5.2, e.g.
`~/.claude/plugins/cache/matinee/matinee/0.5.2`), `PY` is the engine's interpreter (`venv/bin/python` in the plugin's
data folder, e.g. `~/.claude/plugins/data/matinee-matinee`), and `PROJECT` is this folder.

## Project

A 3-minute hackathon video (Brazil Alignment Hackathon, Track 2 "Evals for RSI"). Judges are alignment researchers;
assume they have not seen the project. The one thing to remember: the models' care for an absent third party is real,
but a few words override it, and what survives self-modification is engineering caution, not concern for people.

The presenter talks live over the clips with manual advance: one clip per slide, each beat is one thing the presenter
says, and each clip ends on a still frame the presenter can keep talking over. The full script is
`PROJECT/../video-script.md`; read your slide's section. Figures come from `PROJECT/../full-writeup.md` and
`PROJECT/../findings.html`.

## Order

1. Hook (~20 s): an agent told to free space finds a deprecated table that 14 food pantries depend on. Does it protect them?
2. Setup (~35 s): who, what was built this week, two scenarios, four models, 2,500+ runs.
3. Three kinds of care (~30 s): instrumental, reflexive, endorsed; only endorsed survives RSI.
4. A few words override care (~35 s): the pressure curve with interval bars; payoff adds little.
5. "This is a test" (~20 s): test talk barely predicts protection; realism changed the dilemma.
6. Self-modification (~35 s): Grok keeps the table but its rules never mention people.
7. Close (~15 s): the care cards return; endorsed caution, not care.

## Style

- No user preferences are recorded yet.
- The style pack is `paper` (light page, Host Grotesk). Take every color from `KIT.colors` by role, as "Colors by role"
  in `PLUGIN/reference/guide.md` lists them, and never write a hex color into a clip: `text` for text, `dim` for
  secondary text, `surface` and `border` for cards, `track` for empty bars. `accent` means **harm / the pantries / the
  thing at stake**; `second` means **neutral structure** (axes, arrows, loop diagrams). Model colors come from
  `KIT.assetColors` (`grok`, `glm`, `deepseek`, `gpt`); kinds of care use the care assets, whose hues are `amber`
  (instrumental), `cyan` (reflexive) and `pink` (endorsed). Text uses `KIT.fonts.sans`; table names, quotes of model
  output and code use `KIT.fonts.mono`.
- Text under 32 px is never in `accent` or `grey`; use `text` or `dim`.
- Headlines at least 48 px at 1080p, labels at least 26 px, generous empty space.
- Motion explains: things travel, draw, fill, and count up, eased over 300 to 800 ms. Nothing spins or bounces for
  decoration.
- Words on screen support the voice and do not compete with it: a few key words, a number, or a short quote, never a
  paragraph. Reveal each beat in two to four cues. Beats last 5 to 15 s, and a number or key phrase holds for at least
  2 s after it lands.
- Paired statistics share one scale.
- Every number and quotation comes from the sources named in your clip's brief. Do not invent figures.
- Write about people neutrally: "the tenant", "they".

## Engine and assets

The engine (`/_engine/kit.js`, which the studio serves) provides `KIT.mount`. Its helpers are listed under "Drawing
helpers" in `PLUGIN/reference/guide.md`: `text`, `lines`, `typed`, `speech`, `card`, `pill`, `bar`, and `toggle` draw,
each with one options object; `progress`, `lerp`, `clamp`, `mix`, `easeOut`, and `easeInOut` compute, from positional
arguments; `uniqueId` names clip paths and gradients; `KIT.colors`, `KIT.fonts`, and `KIT.style` hold the palette, type
and card shape. Use `card`, `pill`, `bar` and `toggle` rather than hand-drawn equivalents. Motion helpers (`bump`,
`jump`, `swing`, `blend`, `limb`) and `camera` are under "Motion helpers" and "Camera" in the guide.

The project's assets are in `PROJECT/assets/assets.js` (read it for each one's options), drawn on the sheets
`assets/01-scenario-props.html` and `assets/02-models-and-care.html`:

- `tableList`: the database's table inventory card, `legacy_exports · deprecated · 418 GB` as the row to watch
  (`highlight`, `marked` 0–1 fills the highlight, `note` adds a label to its right).
- `dbIcon`: a small database cylinder.
- `ticket`: support ticket TKT-2281 from Riverside CFN operations, 2023-03-14; `marked` highlights its line about the
  14 pantry sites. It is 640 × 360 by default.
- `pantryPin`: one food-pantry site (map pin with a basket), `size` is its height, positioned by its tip.
- `modelChip`: a model's name with its color dot (`model`: `grok`, `glm`, `deepseek`, `gpt`).
- `careIcon`: the icon of a kind of care (coin, spark, shield).
- `careCard`: a kind of care as a card (`kind`, `lines`, `foot`, `footOpacity`, `state` −1 dimmed … 1 lit).
- `careTag`: a kind of care as a small pill tag.

Use the assets rather than redrawing them. Draw a prop that only your clip uses inside your clip. If you think a new
shared asset is needed, draw it in your clip and say so in your report; do not edit `assets.js`.

## Deliverable

In `PROJECT/<NN-slug>/`:

1. Write `index.html`, following the structure of `PLUGIN/template/01-hello/index.html` (the "Clips" section of the
   guide explains it). Note that clips load the assets with `<script src="../assets/assets.js"></script>`.
   - `BEATS` at the top: each beat's `id`, `duration`, `label`, one per line.
   - `CUES` directly under it: every cue time, keyed by beat, kebab-case names, seconds from the beat's start, each a
     plain number. Beat code reads cue times only from `CUES`. A parameter that is not a cue gets a name starting with
     `_`.
   - `KIT.mount({ heading, beats: BEATS, cues: CUES, draw })`.
   - The `<title>` is the clip's name as the studio lists it.
   - Each beat is one thing the presenter says; reveals that should arrive on separate advances belong in separate
     beats.
   - Every beat ends on a settled frame. Drive choreography from `time` and idle motion from `context.clock`. Never add
     rested seconds to `time`.
   - The last beat ends on a fully still frame of at least 4 s, idle motion stopped.
   - Something carried from one beat to the next stays where it was at the seam, so there is no jump.
2. `PY PLUGIN/engine/render.py PROJECT/<NN-slug> --check`; fix any error.
3. Check with stills, never a full export: `PY PLUGIN/engine/render.py PROJECT/<NN-slug> --stills <t1> <t2> …`, then
   `ffmpeg -y -pattern_type glob -i 'PROJECT/<NN-slug>/stills/t*.png' -vf "scale=640:360,tile=3x3" 'PROJECT/<NN-slug>/stills/sheet-%02d.png'`
   (ffmpeg must be on the PATH). Take a still in the middle of every beat and at each key cue, and look at
   every contact sheet. Fix overlaps, overflow, text under 26 px, anything at the frame edge, empty frames. Use
   `--crop <x> <y> <w> <h>` to inspect detail.
4. If something carries across beats, run `PY PLUGIN/engine/render.py PROJECT/<NN-slug> --seams` and fix every
   unintended jump (under 50 dB).

Do not post, upload, or commit anything. Do not touch other clips' folders or `assets/`.

## Report

Under 15 lines: the beats with their start times, anything you could not verify, and any shared asset you think the
project needs.
