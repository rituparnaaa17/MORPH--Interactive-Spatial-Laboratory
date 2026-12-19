// Four animated stops, followed by a two-setting experiment for each model.
export const stories = [
  null,
  [
    [
      "Metal base",
      "Imagine screwing a bulb into your study lamp. The threaded side and the tiny foot are separate contacts. The dark band keeps them apart.",
    ],
    [
      "Lead wires",
      "Follow the bright dots from one contact toward the filament and back through the other wire. They trace a continuous path.",
    ],
    [
      "Tungsten filament",
      "This fine wire resists the flow of charge. It heats up enough to emit visible light. Most of the electrical energy leaves as heat.",
    ],
    [
      "Glass envelope",
      "The sealed glass keeps oxygen away from the hot tungsten. Inside is a vacuum or a protective gas.",
    ],
    [
      "Dim desk lamp",
      4,
      12,
      "Bright desk lamp",
      8,
      12,
      "How much more power does the brighter setting use?",
    ],
  ],
  [
    [
      "Permanent magnet",
      "Think of the magnet in a pair of headphones. Its steady field fills a narrow gap where the coil can move.",
    ],
    [
      "Voice coil",
      "The music signal reverses current in the copper wire. Watch the coil move back and forth in the magnetic field.",
    ],
    [
      "Cone",
      "The coil drives this lightweight diaphragm. Its flexible edge lets it travel while keeping it centred.",
    ],
    [
      "Sound wave",
      "As the cone pushes out, air molecules crowd together. The compression travels toward your ear while each molecule moves only a short distance.",
    ],
    [
      "Concert A",
      440,
      45,
      "Lower octave",
      220,
      45,
      "Play both tones. Which wave has twice the wavelength?",
    ],
  ],
  [
    [
      "Object",
      "Picture a small arrow on your camera’s subject. Rays leave its tip in many directions. Follow just two of them.",
    ],
    [
      "Optical centre",
      "The cyan ray passes through the centre of the thin lens. In this model it continues in the same direction.",
    ],
    [
      "Focal point",
      "The pink ray starts parallel to the axis. The lens bends it through the far focal point, marked with a dot.",
    ],
    [
      "Image plane",
      "The two rays cross below the axis. Put a screen here and you get an upside-down image. This is where a camera sensor would sit.",
    ],
    [
      "Close subject",
      24,
      12,
      "Distant subject",
      48,
      12,
      "Where should the screen move when you step away from the lens?",
    ],
  ],
  [
    [
      "Crank arm",
      "Imagine pressing a pedal at the top of a hill. Your foot turns the crank around the centre of the front chainring.",
    ],
    [
      "Chainring",
      "The front teeth pull the chain. Count the blue marker’s laps to track one complete pedal revolution.",
    ],
    [
      "Chain",
      "Each link carries motion from front to rear. The upper run travels toward the rear sprocket in this view.",
    ],
    [
      "Rear sprocket",
      "A smaller sprocket needs fewer links per revolution. It turns faster for each pedal stroke, but gives you less turning force at the wheel.",
    ],
    [
      "Hill climb",
      28,
      28,
      "Flat road",
      48,
      16,
      "How many wheel turns does one pedal revolution produce in each gear?",
    ],
  ],
  [
    [
      "Pivot",
      "Find the point that stays still. The pendulum rotates around this support while gravity pulls the bob downward.",
    ],
    [
      "Rod",
      "Measure from the pivot to the centre of the bob. A longer pendulum swings more slowly.",
    ],
    [
      "Bob",
      "At the ends of the arc the bob briefly stops. At the bottom it moves fastest as gravitational energy becomes kinetic energy.",
    ],
    [
      "Swing path",
      "One period is a complete trip out and back to the same side. Watch the glowing trail fade behind the bob.",
    ],
    [
      "Earth",
      90,
      9.81,
      "Moon",
      90,
      1.62,
      "Would your pendulum clock lose or gain time on the Moon?",
    ],
  ],
  [
    [
      "Fretboard",
      "Press a string against a fret to move one end of its vibrating length. The metal frets provide repeatable positions for notes.",
    ],
    [
      "Bridge",
      "The bridge anchors the other end of the string. It transfers vibrations to the body of an acoustic guitar.",
    ],
    [
      "String",
      "In the fundamental mode both ends stay still. The centre moves the most. Watch the string curve as it vibrates in slow motion.",
    ],
    [
      "Standing wave",
      "The dotted curves mark the two extreme shapes. Shortening the same string to half its length doubles its fundamental frequency.",
    ],
    [
      "Open string",
      64,
      64,
      "Twelfth fret",
      32,
      64,
      "Turn on the tone and switch between the two lengths. Can you hear the octave?",
    ],
  ],
  [
    [
      "Saturn",
      "Saturn’s gravity continually changes the direction of each particle’s motion. Without that inward pull a particle would travel along a tangent.",
    ],
    [
      "Inner ring",
      "Follow the gold particle. It travels around a smaller circle and moves faster than particles farther out.",
    ],
    [
      "Outer ring",
      "Follow the violet marker. An outer particle covers a longer path at a lower speed, so one orbit takes more time.",
    ],
    [
      "Orbit comparison",
      "Watch the markers drift apart. The rings consist of many orbiting pieces of ice and rock, so they can move at different rates.",
    ],
    [
      "Inner orbit",
      80000,
      4,
      "Outer orbit",
      140000,
      4,
      "Compare the two orbital periods at the same playback speed.",
    ],
  ],
  [
    [
      "Glass cover",
      "Sunlight enters through the protective cover. Watch the light streaks travel toward the blue cells below.",
    ],
    [
      "Silicon cells",
      "Absorbed light can free charge carriers in silicon. An internal electric field separates them so the cell can supply current to a circuit.",
    ],
    [
      "Metal contacts",
      "Fine conducting fingers gather charge. The wider strips connect the cells and carry current toward the output.",
    ],
    [
      "Backsheet & leads",
      "The back protects the cells. Two insulated leads carry DC power to a load or inverter.",
    ],
    [
      "Cloudy",
      250,
      20,
      "Clear sky",
      1000,
      20,
      "How many watts does one square metre produce in each case?",
    ],
  ],
  [
    [
      "Primary coil",
      "Alternating current in this winding sets up a changing magnetic field. The direction reverses every half cycle.",
    ],
    [
      "Iron core",
      "The iron gives magnetic flux a path through both coils. Thin insulated layers help reduce circulating currents in the metal.",
    ],
    [
      "Magnetic flux",
      "The moving marks illustrate a field that changes direction. The coils share magnetic flux without touching electrically.",
    ],
    [
      "Secondary coil",
      "Changing flux induces a voltage across this winding. More turns give a higher voltage for the same change in flux.",
    ],
    [
      "Step down",
      120,
      60,
      "Step up",
      60,
      120,
      "Can you predict both outputs from a 12 V AC input?",
    ],
  ],
  [
    [
      "Input piston",
      "Press the smaller piston. Force divided by the piston area gives the pressure increase.",
    ],
    [
      "Hydraulic fluid",
      "The connected liquid transmits the pressure change. The moving dots show the displacement of fluid through the connecting pipe.",
    ],
    [
      "Output piston",
      "Pressure acts over the wider face. A larger area produces more upward force while moving a shorter distance.",
    ],
    [
      "Platform",
      "The platform rises with the wide piston. In this ideal model the force gain exactly trades off against travel distance.",
    ],
    [
      "Equal pistons",
      60,
      10,
      "Wide piston",
      60,
      50,
      "What do you give up to multiply the lifting force by five?",
    ],
  ],
  [
    [
      "Support",
      "The upper mount holds one end of the spring fixed. Use it as a reference as you follow the load.",
    ],
    [
      "Coil spring",
      "Stretching or compressing the spring changes its restoring force. A stiffer spring gives more force for the same displacement.",
    ],
    [
      "Moving mass",
      "The load keeps moving as it crosses equilibrium. Increasing mass makes it harder to accelerate.",
    ],
    [
      "Equilibrium",
      "The dashed line marks the resting position. The arrow shows the net restoring force pointing back toward this line.",
    ],
    [
      "Light load",
      2,
      150,
      "Heavy load",
      8,
      150,
      "How does quadrupling the mass change the time per bounce?",
    ],
  ],
];
