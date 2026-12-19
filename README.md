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
