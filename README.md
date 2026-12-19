# MORPH — Interactive Spatial Laboratory

An animated browser lab for exploring everyday physics. Start on Home, choose a subject or search by concept, and change a variable to see its effect. Bookmarks and completed challenges stay in browser storage on that device.

## Run locally

Use Node.js 22 or newer and Python 3. From the project root run

```sh
npm ci
npm test
npm run build
python -m http.server 8000 -d dist
```

On Windows use `py` if `python` is unavailable. Open http://localhost:8000. For static hosting use `npm run build` and the `dist` directory. Keep the HTML and CSS in dist when rebuilding. The build copies the fonts and generates JavaScript bundles.

## Activities

| Lab | Try this |
|---|---|
| Electric fan | Separate eight assemblies, inspect the motor, adjust friction and answer the rebuild questions. Drag to rotate, use Space for motion, and R to reset. |
| Light bulb | Double the voltage across a fixed resistance and compare power. |
| Loudspeaker | Change frequency and amplitude separately. Enable audio to hear the difference. |
| Convex lens | Follow two principal rays and find the image at twice the focal length. |
| Bicycle gears | Compare front and rear tooth counts against wheel turns per pedal turn. |
| Pendulum clock | Compare Earth and Moon gravity. |
| Guitar string | Halve the vibrating length and listen to the change in pitch. |
| Saturn’s rings | Compare circular orbital periods at two radii. |

## Implementation

The dashboard and navigation live in dashboard.js. The animations use procedural Canvas drawings in art.js and render.js. Lesson content and calculations are in labs.js. The fan uses a layered orthographic illustration, with component inspection, a local keyword guide and narration through browser speech synthesis. Other lessons are animated diagrams. The fan speed, airflow, brightness and field lines are illustrative. The sound demos generate sine tones.

The optional fan scanner loads MobileNet V2 on demand from TF Hub. Image inference runs locally. Its match is a suggestion, and the pictured fan may have different internals. The scanner needs network access for weights and the camera requires HTTPS or localhost. The lesson catalogue works independently of the scanner.

## Detailed tours and personal study

The catalogue now includes 12 labs. The other 11 labs join the fan with a guided breakdown, four selectable layers each, narrated text through the browser, slow motion, a close-up view and two example experiment settings. The layers use simplified Canvas diagrams. Select Separate or Start tour, choose a layer and open Close-up. Pick Experiment to change the variables. The sketches in the guided tour use fixed reference values.

| New lab | Compare |
|---|---|
| Solar Panel | A cloudy day and clear sunlight on a 1 m² panel |
| Transformer | Step-down and step-up turns ratios with an ideal 12 V AC supply |
| Hydraulic Lift | Equal and unequal piston areas, including the tradeoff between force and travel |
| Suspension Spring | Light and heavy loads on an undamped spring |

Name, notes, bookmarks, most recent lab, tour position and experiment settings are stored in localStorage. They remain on that browser profile and are visible to others using it. Clear text in the name or note field to remove it. Speech support depends on installed voices.

The source for the illustrated breakdowns is layers.js. See stories.js for the narration and paired settings, tour.js for playback and personal.js for the notebook. The numerical tests also exercise drawing commands using a mock Canvas context.
