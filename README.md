# The Little Toy Shop

A 2D toy shop game for Year 1, made with HTML5 and SVG pictures (no libraries).
It runs in any modern browser and works well on touchscreens, Chromebooks and interactive whiteboards.

## How to play

1. A customer walks in and the narrator says what they want. The words also show at the top, and a speech bubble shows pictures.
2. Tap toys on the shelves to put them in the basket. Tap a toy in the basket to take it out.
3. Tap the green tick to give the basket to the customer.
4. The customer pays coins, and the narrator counts them into the coin jar: "one, two, three..."
5. Spend coins in the **Toys** catalogue (new toys) and on **Decorate** (decorations and wallpaper).

If the basket is wrong, the narrator says why: not enough toys, too many toys, or the wrong toy.
After two wrong tries, the right toys on the shelf glow.

## Toys and requests

Requests are made up fresh each time from the toys the shop has.

**Starting toys (5):** ball, teddy bear, car, duck, drum.

| Request | Example | Needs |
|---|---|---|
| Name | "one duck" | always |
| Colour | "one blue car" | ball or car (start) |
| Size | "one big teddy bear" | teddy bear (start) |
| Counting to 3 | "three balls" | always |

**Toys to buy (10).** Each one adds a new kind of request:

| Toy | Price | New request |
|---|---|---|
| Kite | 5 | a toy that can fly |
| Boat | 6 | a toy for the bath |
| Train | 8 | a toy with wheels |
| Bunny | 8 | a soft, cuddly toy |
| Xylophone | 10 | a toy that makes music |
| Robot | 10 | two different toys ("one robot and one ball") |
| Blocks | 12 | colour and number ("three blue blocks") |
| Rocket | 12 | counting up to 5 |
| Dinosaur | 15 | three different toys |
| Balloon | 15 | something in a colour ("something red") |

Clue requests accept any toy that fits: a toy with wheels can be the car or the train.

**Decorations:** bunting, plant, clock (it shows the real time), fairy lights, rainbow painting, fish bowl, bubble machine, shop cat, and four wallpapers.

## Narration

Every line is in [`js/narration.js`](js/narration.js). Requests are put together from short pieces, e.g.
`want` + `n3` + `c_blue` + `tp_blocks` → "This customer wants three blue blocks."

- **Recorded voice:** clips are recorded with **HeyGen Voice Turbo (free) through OpenRouter** (`heygen/heygen-voice-1-turbo:free`, voice "felicity", the same voice as Furniture Builders). The game plays a clip for every id listed in `audio/manifest.js`.
- **Fallback:** any line without a clip is read by the device's built-in voice, so the game always talks.

### Recording the clips

Run this once on your own computer (needs Python and ffmpeg). The key stays on your computer and is never put in the game:

```
$env:OPENROUTER_API_KEY = "sk-or-..."      # PowerShell; never commit this
python tools/record_narration.py
```

It records the 81 lines into `audio/` and updates `audio/manifest.js`.
Use `--sample` to hear the voice first, `--only welcome --force` to re-record one line, and `--voice nadine --force` to change voice.

## Teacher tips

- **Menu → Picture help** turns the bubble pictures off, so children must listen or read.
- **Menu → For teachers → Unlock every toy** sets up a demo.
- **Menu → Start over** clears coins, toys and decorations on that device. Progress is saved in the browser.
- The speaker button repeats the last thing the narrator said.

## Running locally

Open `index.html`, or use any static web server, for example:

```
python -m http.server 8000
```

Then open http://localhost:8000.
