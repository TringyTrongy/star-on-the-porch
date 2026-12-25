# Star on the Porch

Cut one panel of a paper star. All twenty panels get the cut, and the lamp inside throws your pattern on the wall.

**[Cut a star](https://tringytrongy.github.io/star-on-the-porch/)**, then send it to someone as a link.

![Holes appear in one paper panel and in a lit red star above it, while coloured light spreads over the wall.](media/star-on-the-porch.gif)

- Tap the panel for a round hole. Drag for a long one.
- Put coloured tissue behind a cut, and that colour reaches the wall.
- Drag the star to turn it.
- Keyboard: arrow keys move over the panel, Enter cuts, and Shift with the arrows draws a long cut.

## How it works

- `src/star.js` holds the one triangle that every panel is made from. To find where a ray of light leaves the star, it folds the direction of the ray the way the paper is folded, and looks at the one flat panel. The tests compare that with trying all twenty panels, for 4,000 directions.
- `src/scene.js` draws the porch in WebGL 2. For every spot on the wall and ceiling it looks back at the lamp, through the paper. The further the wall is behind the paper, the softer the edge, because the bulb has a size.
- The link holds every cut, nine letters each. There is no server and nothing is stored.

Plain HTML, CSS and JavaScript, with no build step. `npm start` serves it and `npm test` runs the tests.

## Limits

- Light goes straight out and stops. It does not bounce around inside the paper or off the walls; I added a little even glow instead.
- Real paper would drop a piece if your cuts closed a loop. Mine floats.
- The shape, the porch and the brightness are my choices, not measured from a real star.
- There is no pattern to print yet.
- At most 60 cuts.

Wikipedia's [Christmas by country](https://en.wikipedia.org/wiki/Observance_of_Christmas_by_country) mentions lit stars hung outside homes in India.

Built with Claude Code. Font: Manjari, under the Open Font License. Code: MIT.
