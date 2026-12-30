# Design

A ribbon-tied envelope and a stack of ivory letterpress cards laid on deep brown velvet. Intimate and phone-first.

## Colours

Tokens live in `src/assets/base.css`.

| Token                                 | Value                             | Use                                       |
| ------------------------------------- | --------------------------------- | ----------------------------------------- |
| `--deep` / `--brown` / `--brown-glow` | `#5a2e24` / `#723e31` / `#7c4738` | Page ground, lit from the top             |
| `--paper` / `--ivory` / `--greige`    | `#fbfaf8` / `#f2f1ef` / `#d9d2cc` | Cards; text on brown; quiet text on brown |
| `--champagne`                         | `#d9b18e`                         | Hairlines, ribbon and ornament only       |
| `--champagne-text`                    | `#eccfb0`                         | Accent text on brown                      |
| `--terracotta`                        | `#a67564`                         | Lace and ornament only                    |
| `--terracotta-text`                   | `#8a5546`                         | Accent text on paper                      |

The `-text` variants exist because the ornament colours are too faint for small type.

## Type

- Cormorant Garamond: headings and running lines. Section titles are spaced capitals.
- Jost: labels, dates, buttons and practical details. Never below 12px.
- Pinyon Script: ampersands, signatures and the guest's name only.
- Tiro Devanagari Hindi: all Nepali text.

## Shape and layout

- The portrait sits in an arch; cards have arched tops or notched corners.
- The portrait is the only video: silent, looping and about 1 MB. `couple-alive.jpg` is its first frame and stays
  underneath for reduced motion and for phones that block autoplay, so replace both files together.
- Story pictures are cut to loose, uneven shapes, and the couple reaches out over the edge. The shape is part of the
  picture file, with a terracotta shape and a champagne line behind it in `LoveStory`.
- One centred column on phones. From 820–900px, events and story sit side by side, while the finale
  runs the full width.

## Motion

- Scroll motion goes through `useMotion`, which skips it for visitors who ask for reduced motion.
- An element's transform has one owner: GSAP animates a wrapper, CSS animates what is inside it.
- Never transform a scroll trigger that moves far: it is measured where it is drawn.
  Move a child instead.
- Photos arrive once and settle. They are not tied to the scrollbar, which would leave them half-faded mid-scroll.
- Petals stay behind the content. The three large, blurred ones on the first screen pass in front, but only at the edges.
- Depth is for the first screen, the finale and the footer that follows it. Far layers lag behind the scroll, near ones run ahead, and a lower
  layer lags at least as much as the one above it so they never overlap.
- Lamps (`DiyaRow`) light one by one, once, and each story chapter has more of them than the last.
- Music starts with the tap that opens the envelope and can always be muted from the corner button.
- A pulsing wax seal (`WaxSeal`) marks everything that opens or turns. Do not use it as plain decoration.
