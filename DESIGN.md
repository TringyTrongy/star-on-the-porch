---
name: Star on the Porch
description: Cut one panel of a paper star, and the lamp inside throws the pattern on the wall.
colors:
  night: "#0f1c24"
  wall: "#24434f"
  lamp: "#ffd08a"
  pale: "#e9f1f2"
  lamp-light: "#ffe2b4"
  lamp-ink: "#1d1206"
  edge-grey: "#6d858e"
  white: "#ffffff"
  disabled-fill: "#31464f"
  disabled-ink: "#c3d0d4"
  disabled-text: "#7f959d"
  fold-ink: "#1c2a33"
  paper-red: "#d3262b"
  paper-yellow: "#f4b51e"
  paper-white: "#f6efe2"
  paper-blue: "#2f62c9"
  paper-green: "#2c8a4b"
  tissue-yellow: "rgb(255, 176, 20)"
  tissue-pink: "rgb(255, 52, 120)"
  tissue-green: "rgb(60, 230, 70)"
  tissue-blue: "rgb(60, 130, 255)"
typography:
  display:
    fontFamily: "Manjari, sans-serif"
    fontSize: "clamp(2.7rem, 4.5vw, 4.1rem)"
    fontWeight: 700
    lineHeight: 1
  count:
    fontFamily: "Manjari, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  headline:
    fontFamily: "Manjari, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1
  lead:
    fontFamily: "Manjari, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Manjari, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Manjari, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
  label:
    fontFamily: "Manjari, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  sm: "0.4rem"
  round: "50%"
spacing:
  xs: "0.4rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.4rem"
components:
  button-primary:
    backgroundColor: "{colors.lamp}"
    textColor: "{colors.lamp-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: "3rem"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.lamp-light}"
  button-primary-active:
    backgroundColor: "{colors.white}"
  button-primary-disabled:
    backgroundColor: "{colors.disabled-fill}"
    textColor: "{colors.disabled-ink}"
  button-text:
    textColor: "{colors.pale}"
    typography: "{typography.body}"
    padding: "0"
    height: "2.75rem"
  button-text-hover:
    textColor: "{colors.lamp}"
  button-text-disabled:
    textColor: "{colors.disabled-text}"
  swatch:
    rounded: "{rounded.round}"
    size: "2rem"
  input-link:
    textColor: "{colors.pale}"
    rounded: "{rounded.sm}"
    padding: "0 0.6rem"
    height: "2.75rem"
    width: "100%"
---

# Design System: Star on the Porch

## Overview

**Creative North Star: "The porch at night"**

The lit star and what it throws on the wall are the page. The controls sit on a dark bench beside them, holding one panel of paper. The setting is a blue-green night, and the only warm light in the interface is the lamp's amber.

The scene is drawn light: a ray-traced wall, ceiling, wire and paper. The interface around it is flat and quiet, set in one round typeface. The voice is first person, plain and warm.

**Key Characteristics:**
- The porch scene fills the first screen; the bench takes a narrow column of it.
- Night surfaces, pale text, amber for the few things that matter.
- Saturated colour belongs to paper, tissue and the light they throw.
- One typeface in two weights.

## Colors

A dark blue-green ground with one warm accent; every other strong colour is a material the visitor picks.

### Primary
- **Lamp Amber** (lamp): the title, the hole count, the one filled button, the focus ring, the selected swatch and its label, and text hover.

### Neutral
- **Night** (night): page ground, bench, bare holes on the paper panel, the browser theme colour.
- **Wall Teal** (wall): the ground of the explanation section below the porch.
- **Pale** (pale): all running text.
- **Edge Grey** (edge-grey): the 2px ring of swatches and the border of the link field.
- **Disabled set** (disabled-fill, disabled-ink, disabled-text): unavailable buttons only.

### Materials
- **Paper** (paper-red, paper-yellow, paper-white, paper-blue, paper-green): swatches and the panel fill. The scene uses its own light values for each paper.
- **Tissue** (tissue-yellow, tissue-pink, tissue-green, tissue-blue): swatches, the cut holes on the panel and the colour the light takes.

### Named Rules
**The One Lamp Rule.** Amber is the only accent in the interface. A new control uses it for focus, selection or hover, or as the single primary action.

**The Material Colour Rule.** Paper and tissue colours show what something is made of. They never style text, buttons or surfaces.

## Typography

**All roles:** Manjari, with a sans-serif fallback. A round Malayalam typeface, self-hosted in weights 400 and 700.

### Hierarchy
- **Display** (700, clamp(2.7rem, 4.5vw, 4.1rem), 1): the page title, in amber, balanced wrapping.
- **Count** (700, 3.2rem, 1, tabular figures): the number of holes, in amber, with its sentence set in body beside it on the baseline.
- **Headline** (700, 1.75rem, 1): section headings below the porch.
- **Lead** (400, 1.375rem): the one line under the title.
- **Body** (400, 1.0625rem, 1.5): running text, at most 34rem wide in the explanation columns. Fieldset legends use it in 700.
- **Button** (700, 1.125rem): the primary button.
- **Label** (400, 0.9375rem, 1.2): swatch names; 700 and amber when selected.

### Named Rules
**The Two Weights Rule.** Only 400 and 700 are loaded. Do not ask for any other.

## Layout

The first screen is the porch: a full-bleed canvas at least max(100svh, 46rem) tall, with the bench laid over its left side at min(29rem, 42vw). The camera shifts so the star stays centred in the space the bench leaves.

The bench is a single column: title, lead, panel, status line, two swatch rows, then the count, the primary button and the text buttons. The count is pushed to the bottom of the column. Swatch rows are five equal columns.

The section below is three equal columns with a full-width footer. Its side padding, clamp(1.2rem, 2.4vw, 2.4rem), matches the bench's.

At 860px and below, the porch becomes its own block (44svh, at least 300px) above a full-width bench, and the explanation becomes one column. The panel's aspect ratio changes from 2.75 to 2.5.

## Elevation & Depth

The interface has no shadows. Surfaces are separated by flat tone: night for the bench, wall teal for the section below.

Depth belongs to the scene alone: light falls off with distance, spot edges soften as the wall gets further behind the paper, the lamp glows through the holes, and the corner where wall meets ceiling darkens.

### Named Rules
**The Light Is In The Picture Rule.** Glow, falloff and shade are rendered in the porch scene. Controls never imitate them with CSS.

## Shapes

Rectangles have one small radius (0.4rem): the primary button, the link field and the panel canvas. Swatches are circles with a 2px grey ring. The paper panel is a triangle with a dashed glue line inside its edge. A cut is a round hole or a pointed leaf shape with two curved sides.

## Components

### Buttons
- **Primary:** one amber bar across the bench, no border. Lighter amber on hover (pointer devices), white while pressed, grey-teal when there is nothing to copy. After copying, its words change for two seconds.
- **Text:** underlined words in a wrapping row with 1.4rem gaps and a 2.75rem touch height. Amber on hover; disabled ones turn grey and lose the underline.

### Swatches (paper and tissue)
Native radio buttons made invisible over a circle and its name, so the whole cell is the target (at least 3.9rem tall). Selected: a 3px amber ring offset 2px and a bold amber name. Keyboard focus: a 3px white ring offset 4px.

### Inputs
The link field appears only when copying fails: transparent, 2px edge-grey border, small radius, full width.

### Paper panel (signature)
One triangle of the star on a transparent canvas. Tap cuts a round hole, drag cuts a leaf; the cut shows while it is being drawn. Bare holes show night, tissue holes show their colour. The keyboard gets a ring cursor, with arrows to move, Enter to cut and Shift for a long cut. The dashed line and cursor are white, or fold-ink on yellow and white paper.

### Porch scene (signature)
The star hangs from a dark wire before a plaster wall with a red skirting band, under a timber ceiling with beams. Drag turns it, and a flick carries it on. Left alone it sways slightly. With reduced motion it neither sways nor carries on.

### Status line
One line under the panel, announced to screen readers, that says what just happened or why a cut was refused.

### Focus
Everything else uses a 3px amber outline offset 3px.

## Do's and Don'ts

### Do:
- **Do** keep the lit star and its wall the largest thing on the first screen.
- **Do** use amber for the name, the count, the one primary action and for focus, selection and hover.
- **Do** keep text pale on night or wall teal, and lamp-ink on amber.
- **Do** write status and help in plain first-person sentences.
- **Do** honour reduced motion in any new movement.

### Don't:
- **Don't** add a second filled button or a second accent colour.
- **Don't** add shadows, gradients or glow to the interface; the scene carries the light.
- **Don't** use paper or tissue colours for anything but paper, tissue and their light.
- **Don't** add a third type weight or a second typeface.
