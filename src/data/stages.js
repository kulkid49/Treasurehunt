import { STAGES_EXTENDED } from './stagesExtended';

// Each playable stage has an ordered list of puzzles. The LAST puzzle's
// answer is always the stage passkey — solving it unlocks the treasure.
const STAGES_CORE = [
  {
    id: 1,
    accentColor: "#8a7654",
    motifDesc: "Drifting dust motes in a thin light shaft; faint floorboard-plank texture",
    icon: "box",
    title: "The Attic Beginning",
    theme: "adventurer",
    tagline: "Dust, old maps, and a first spark of curiosity.",
    treasure: "A brass compass that always points to the next mystery",
    puzzles: [
      {
        type: "quiz",
        prompt: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        answer: "Mars",
      },
      {
        type: "word",
        style: "riddle",
        prompt:
          "I have keys but no locks. I have space but no room. You can enter, but you can't go outside. What am I?",
        answer: "Keyboard",
      },
      {
        type: "math",
        expression: "6 + 4 \u00D7 (3 \u2212 1) \u00F7 2",
        answer: "10",
      },
      {
        type: "webhunt",
        url: "https://en.wikipedia.org/wiki/Great_Wall_of_China",
        instructions:
          "Open the linked article. According to its infobox, in which country is the Great Wall located?",
        answer: "China",
      },
      {
        type: "map",
        lat: 48.8584,
        lng: 2.2945,
        riddle:
          "Standing tall in Paris since 1889, an iron lady watches over the Seine. Open the map, find her name.",
        answer: ["Eiffel Tower"],
        isFinal: true,
      },
    ],
  },
  {
    id: 2,
    accentColor: "#2f6f6b",
    motifDesc: "Slow-rolling wave-line pattern along the bottom edge",
    icon: "anchor",
    title: "Harbor of Whispers",
    theme: "pirate",
    tagline: "Salt air, old rope, and a flag that means trouble.",
    treasure: "A weathered spyglass that reveals faint constellations",
    puzzles: [
      {
        type: "word",
        style: "riddle",
        prompt:
          "What has a bed but never sleeps, mouths but never eats, and banks but no money?",
        answer: "River",
      },
      {
        type: "quiz",
        prompt: "What is the skull-and-crossbones pirate flag commonly called?",
        options: ["The Black Spot", "Jolly Roger", "Dead Man's Banner", "Crimson Tide"],
        answer: "Jolly Roger",
      },
      {
        type: "math",
        expression: "(15 \u2212 3) \u00D7 2 + 8 \u00F7 4",
        answer: "26",
      },
      {
        type: "cipher",
        method: "Caesar shift +3 (A\u2192D, B\u2192E, ...)",
        ciphertext: "WUHDVXUH",
        answer: ["Treasure"],
      },
      {
        type: "map",
        lat: 40.6892,
        lng: -74.0445,
        riddle:
          "A copper lady lifts her lamp beside New York's golden door. Open the map, find her name.",
        answer: ["Statue of Liberty"],
        isFinal: true,
      },
    ],
  },
  {
    id: 3,
    accentColor: "#4a4a52",
    motifDesc: "Diagonal \"rain streak\" lines drifting down slowly; occasional lamp-flicker vignette",
    icon: "search",
    title: "The Detective's Ledger",
    theme: "noir detective",
    tagline: "Rain on the window, a case file, and a suspicious silence.",
    treasure: "A magnifying glass that fogs up whenever a clue is close",
    puzzles: [
      {
        type: "quiz",
        prompt:
          "In Arthur Conan Doyle's stories, what is the profession of Sherlock Holmes' companion Dr. Watson?",
        options: ["Lawyer", "Doctor", "Journalist", "Detective"],
        answer: "Doctor",
      },
      {
        type: "word",
        style: "anagram",
        letters: "EDETCEVIT",
        prompt: "Unscramble the letters to find a profession that solves crimes.",
        answer: "Detective",
      },
      {
        type: "math",
        expression: "20 \u2212 (6 + 2) \u00D7 2 + 5",
        answer: "9",
      },
      {
        type: "webhunt",
        url: "https://en.wikipedia.org/wiki/Scotland_Yard",
        instructions:
          "Open the linked article. In which city is Scotland Yard located, according to the article?",
        answer: "London",
      },
      {
        type: "cipher",
        method: "Morse code",
        ciphertext: ".- .-.. .. -... ..",
        answer: ["Alibi"],
      },
      {
        type: "map",
        lat: 51.5007,
        lng: -0.1246,
        riddle:
          "A great bell tolls beside the Thames, guarding Westminster's chimes. Open the map, find its name.",
        answer: ["Big Ben", "Elizabeth Tower"],
        isFinal: true,
      },
    ],
  },
  {
    id: 4,
    accentColor: "#3b5bdb",
    motifDesc: "Slow parallax starfield with 1-2 twinkling stars",
    icon: "radio",
    title: "Signal from Kepler-9",
    theme: "sci-fi",
    tagline: "Static on the comm channel. Something out there is counting down.",
    treasure: "A meteorite fragment that hums faintly at night",
    puzzles: [
      {
        type: "quiz",
        prompt: "What is the closest known star to Earth besides the Sun?",
        options: ["Sirius", "Alpha Centauri", "Proxima Centauri", "Betelgeuse"],
        answer: "Proxima Centauri",
      },
      {
        type: "word",
        style: "riddle",
        prompt: "The more you take, the more you leave behind. What am I?",
        answer: "Footsteps",
      },
      {
        type: "math",
        expression: "3\u00B2 + (18 \u00F7 3 \u2212 2) \u00D7 5",
        answer: "29",
      },
      {
        type: "cipher",
        method: "Shift cipher, shift = 5 (A\u2192F, B\u2192G, ...)",
        ciphertext: "LFQFCD",
        answer: ["Galaxy"],
      },
      {
        type: "webhunt",
        url: "https://en.wikipedia.org/wiki/International_Space_Station",
        instructions:
          "Open the linked article. In what year did the ISS's first module (Zarya) launch?",
        answer: "1998",
      },
      {
        type: "map",
        lat: 28.5729,
        lng: -80.649,
        riddle:
          "Where rockets rise from a Florida marsh, and countdowns end in thunder. Open the map, find this launch site.",
        answer: ["Kennedy Space Center"],
      },
      {
        type: "quiz",
        isFinal: true,
        prompt:
          "What single word do mission control and astronauts commonly say at the moment of launch, right after \"...three, two, one\"?",
        options: ["Ignition", "Liftoff", "Go", "Clear"],
        answer: "Liftoff",
      },
    ],
  },
  {
    id: 5,
    accentColor: "#3f7d4e",
    motifDesc: "Softly pulsing firefly dots drifting upward",
    icon: "sparkles",
    title: "The Enchanted Grove",
    theme: "fantasy",
    tagline: "Moss-covered stones and a hush that feels like listening.",
    treasure: "A single acorn that never seems to weigh anything at all",
    puzzles: [
      {
        type: "quiz",
        prompt:
          "In Norse mythology, what is the name of the great tree said to connect the nine realms?",
        options: ["Bifrost", "Yggdrasil", "Valhalla", "Asgard"],
        answer: "Yggdrasil",
      },
      {
        type: "word",
        style: "anagram",
        letters: "NUCROIN",
        prompt: "Unscramble the letters to find a mythical horned creature.",
        answer: "Unicorn",
      },
      {
        type: "math",
        expression: "(7 + 3)\u00B2 \u00F7 5 \u2212 4",
        answer: "16",
      },
      {
        type: "cipher",
        method: "Reverse the letters, then shift each +2 (A\u2192C, B\u2192D, ...)",
        ciphertext: "PQICTF",
        hint: "Undo the shift first (\u22122 each letter), then reverse what you get.",
        answer: ["Dragon"],
      },
      {
        type: "webhunt",
        url: "https://en.wikipedia.org/wiki/Stonehenge",
        instructions:
          "Open the linked article. In which country is Stonehenge located?",
        answer: ["England", "United Kingdom"],
      },
      {
        type: "quiz",
        prompt: "Which legendary bird is said to rise reborn from its own ashes?",
        options: ["Roc", "Phoenix", "Griffin", "Basilisk"],
        answer: "Phoenix",
      },
      {
        type: "map",
        lat: 27.1751,
        lng: 78.0421,
        riddle:
          "A white marble tomb of eternal love rests beside the Yamuna river. Open the map, find its name.",
        answer: ["Taj Mahal"],
      },
      {
        type: "word",
        style: "riddle",
        isFinal: true,
        prompt:
          "In old fairy tales, a hero speaks a single magic phrase to make a hidden door swing open: \"____, sesame.\" What is the full phrase?",
        answer: ["Open Sesame"],
      },
    ],
  },
  {
    id: 6,
    accentColor: "#8b2a2a",
    motifDesc: "Slow-rotating stone-ring texture behind the card, like a vault door",
    icon: "gem",
    title: "The Vault of Ages",
    theme: "finale",
    tagline: "Every path you've walked converges here, at the last door.",
    treasure: "The Cartographer's Seal — said to mark the bearer as a true finder of lost things",
    puzzles: [
      {
        type: "quiz",
        prompt:
          "Which ancient wonder was a giant bronze statue that once stood at the harbor entrance of Rhodes?",
        options: [
          "Colossus of Rhodes",
          "Lighthouse of Alexandria",
          "Hanging Gardens",
          "Temple of Artemis",
        ],
        answer: "Colossus of Rhodes",
      },
      {
        type: "word",
        style: "anagram",
        letters: "THYARILNB",
        prompt: "Unscramble the letters to find a maze-like structure of winding passages.",
        answer: "Labyrinth",
      },
      {
        type: "math",
        expression: "(5 + 3)\u00B2 \u2212 4 \u00D7 (9 \u00F7 3) + 7",
        answer: "59",
      },
      {
        type: "cipher",
        method: "Atbash cipher (A\u2194Z, B\u2194Y, C\u2194X, ...)",
        ciphertext: "LIZXOV",
        answer: ["Oracle"],
      },
      {
        type: "webhunt",
        url: "https://en.wikipedia.org/wiki/Library_of_Alexandria",
        instructions:
          "Open the linked article. In which Egyptian city was the Great Library located?",
        answer: "Alexandria",
      },
      {
        type: "map",
        lat: -13.1631,
        lng: -72.545,
        riddle:
          "A lost citadel above the clouds, built of Inca stone without mortar. Open the map, find its name.",
        answer: ["Machu Picchu"],
      },
      {
        type: "quiz",
        prompt:
          "What writing system, made of pictorial symbols, did the ancient Egyptians use?",
        options: ["Cuneiform", "Hieroglyphics", "Runes", "Linear B"],
        answer: "Hieroglyphics",
      },
      {
        type: "cipher",
        method: "Binary (8 bits per letter, standard ASCII)",
        ciphertext: "01110110 01100001 01110101 01101100 01110100",
        answer: ["Vault"],
      },
      {
        type: "quiz",
        isFinal: true,
        prompt:
          "From the Latin \"volta,\" meaning a turn or vaulted arch, what single English word names a secure chamber built to store treasure?",
        options: ["Vault", "Crypt", "Cellar", "Bunker"],
        answer: "Vault",
      },
    ],
  },
];

export const STAGES = [...STAGES_CORE, ...STAGES_EXTENDED];

const STAGE_META = Object.fromEntries(
  STAGES.map((s) => [s.id, { title: s.title, theme: s.theme }])
);

// Full 50-stage trail for the expedition map. All 50 stages are playable;
// each unlocks once the previous one is completed.
export const TRAIL = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1;
  const meta = STAGE_META[id];
  return {
    id,
    title: meta ? meta.title : `Stage ${id}`,
    playable: Boolean(meta),
  };
});

export function getStage(id) {
  return STAGES.find((s) => s.id === Number(id));
}
