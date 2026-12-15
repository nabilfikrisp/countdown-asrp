# Promotion Countdown design system

## Character

A colorful pixel-art party keepsake for a friend. The page pairs crisp square geometry and a four-color countdown with the supplied office-worker mascot. The writing remains warm and direct.

## Color

| Token  | Value     | Role                              |
| ------ | --------- | --------------------------------- |
| Ink    | `#321d4d` | Text, outlines, and pixel shadows |
| Paper  | `#fff4d4` | Page ground                       |
| Card   | `#fff9e8` | Greeting surface                  |
| Lemon  | `#ffd84f` | Days and title plate              |
| Coral  | `#f27d68` | Hours                             |
| Sky    | `#8ed8f2` | Minutes                           |
| Mint   | `#85daa2` | Seconds                           |
| Purple | `#9b6bef` | Accent pixels and reveal details  |

Text on the bright unit colors uses ink for contrast. Purple is an accent, not a body-text color.

## Typography

- **Bricolage Grotesque** is used for the opening headline, greeting headline, job title, and timer separators.
- **Nunito** is used for body copy, unit labels, dates, helper text, and ribbon copy.
- Timer values use custom fixed-width 5×7 SVG bitmap numerals. Their SVGs are hidden from assistive technology; each time unit retains its spoken value and label.

Both text faces are self-hosted in `src/fonts/` with their license files. Keep display tracking above `-0.04em` and body copy comfortably readable on phones.

## Geometry and surfaces

Use square corners, stepped clipped corners, dark 3px outlines, small pixel marks, and offset ink shadows. The countdown cards have distinct lemon, coral, sky, and mint fields. The greeting is a single large, light card with a stepped perimeter and a yellow title plate. Edge decorations are crisp pixel stars and squares, not hand-drawn strokes.

## Composition

- **Desktop:** opening headline and countdown occupy the left side; the mascot sits to the right. The reveal places the mascot beside the greeting card.
- **Phone:** headline, timer, and mascot stack in that order. The reveal places the greeting above the smaller mascot. Four units stay in one row; the last ten seconds center and enlarge the seconds display.
- EdgeStars uses separate wide and phone coordinates to keep the decorative pixels square at both aspect ratios.

## Motion

Cards deal in from days to seconds on load. Changed digits flip on the center line in 220ms; a rollover accent travels toward the largest changed unit. In the last ten seconds, the seconds tile takes focus and the multicolor ribbon unfurls. At zero, the ribbon sweeps up to uncover the greeting while edge confetti clears in under two seconds.

During the countdown, the mascot runs a two-second idle loop. The shoulders lift gently and the raised hand follows the elbow, with the portrait and feet held in place. After the reveal, the torso rises one pixel briefly in a 2.8-second breathing loop while the pose holds. Both loops pause when the mascot is offscreen or the tab is hidden.

With reduced motion, the digits update in place, the ribbon and mascot stay static, confetti and sweeping motion are removed, and the greeting uses a short fade.

## Mascot assets

`assets/office-worker-mascot.png` shows the mint-shirt mascot waving during the countdown. `assets/office-worker-mascot-reveal.png` shows the long-sleeve ivory shirt, a confident pose, and a blue-to-red lanyard with a compact black badge. The [mascot generator](scripts/mascot/README.md) rebuilds both sprites and their idle sheets from the shared portrait and body artwork.
