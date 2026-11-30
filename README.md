# Twelve Gold

The twelve gold cloths of the zodiac, each in its object form, sculpted in JavaScript.

There are no mesh files, no textures and no Blender. Each statue is a set of formulas in three.js. Each one has a 24-second film that is cut on the beat of an original score.

**Live gallery: https://alexlisong.github.io/twelve-gold/** (click a statue, then drag to turn it)

![The twelve statues](out/twelve.jpg)

| Sign | Object form | File |
|---|---|---|
| Aries | Standing ram with great spiral horns | `signs/aries.js` |
| Taurus | Standing bull with spikes | `signs/taurus.js` |
| Gemini | Bust with two faces and four raised arms | `signs/gemini.js` |
| Cancer | Low wide crab | `signs/cancer.js` |
| Leo | Crouching lion | `signs/leo.js` |
| Virgo | Kneeling winged maiden at prayer | `signs/virgo.js` |
| Libra | Balance on an armour mound, with a trident and two rods | `signs/libra.js` |
| Scorpio | Scorpion with a bead tail | `signs/scorpio.js` |
| Sagittarius | Winged centaur archer | `signs/sagittarius.js` |
| Capricorn | Standing goat with lyre horns | `signs/capricorn.js` |
| Aquarius | Bust of a maiden who holds an urn above her head | `signs/aquarius.js` |
| Pisces | One level fish on a stand | `signs/pisces.js` |

## How close are they?

These are interpretations, not replicas. Each statue was checked against the original design sheet and, where one exists, a product photo of the object form. The forms and poses follow the official designs. The fine surface detail does not: hand-written formulas cannot match a sculpted mesh. Corrections are welcome.

![The twelve title frames](out/titles.jpg)

## Look at the statues

```bash
./serve.sh
```

This opens the gallery at `http://localhost:8766/index.html`. Click a card to turn a statue with the mouse. The pages need http, so they do not work from `file://`.

- `view.html?sign=leo` shows one statue.
- `showcase.html?sign=leo&live` plays the film in the browser with its music (after you build it).

## Build the films

```bash
./build.sh            # all twelve
./build.sh leo virgo  # only these
```

For each sign the script writes `out/<sign>.wav` (the score), `out/<sign>.mp4` (1080x1920, 30 fps, 24 s) and `out/<sign>.jpg` (the poster). Then it writes `out/twelve.jpg`.

You need `ffmpeg`, Google Chrome, and Python 3 with `numpy`, `scipy`, `pillow` and `playwright`.

The films are not in git because they are large. Download them from the [v1.0 release](https://github.com/AlexLisong/twelve-gold/releases/tag/v1.0).

## How it works

```
signs/<sign>.js    the statue: formulas only
lib/sculpt.js      the kit: lathe, taper, feather, shell, swirl, three golds
lib/showcase.js    the film: camera, light and bloom on one beat clock
tools/music.py     the score: sine, saw and noise, no samples
tools/capture.py   steps the page frame by frame and pipes it to ffmpeg
```

- **One kit.** Limbs and armour are profiles turned on a lathe. Horns, tails and claws are tubes that taper along a curve. A feather is a blade that is bent along its length and cupped across it.
- **One clock.** The film runs at 120 bpm for 48 beats. The camera and the drums read the same beat number, so each cut lands on a hit. The lights pulse on the beat.
- **One key for each sign.** The score is the same piece, moved to a different key for each of the twelve signs.
- **Exact frames.** `capture.py` asks the page for the frame at time `t`, takes a screenshot, and repeats 720 times. The result does not depend on the speed of the computer.

## Add or change a statue

Each sign file builds into `fig` and exports `meta`:

- `C` and `R`: the centre of the statue and the camera distance for a full shot.
- `focus`: the close-up points. The standard 22-shot cut is built from them.
- `shots`: an optional hand-made shot list (Sagittarius has one).
- `glyph`: the sign, drawn as strokes on the plinth.
- `animate(t, { spread, pulse, beat })`: an optional small motion on the beat.

To check a sculpt from 8 sides: `python3 tools/capture.py turn leo shots/leo-turn.jpg`.

## Licence

The code is under the MIT licence (see `LICENSE`). The licence covers the code only. The characters, names and armour designs are not mine to license.

## Credits

Fan work. Saint Seiya and the gold cloths belong to Masami Kurumada. This project is not official and is not for sale. No mesh from any statue or model kit is used.
