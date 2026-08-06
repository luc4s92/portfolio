export interface ArcadeStat {
  label: string;
  value: string;
}

export interface ArcadeSkill {
  title: string;
  status: "Unlocked" | "Training" | "Next Quest";
  level: number;
  description: string;
}

export interface ArcadeFocusArea {
  title: string;
  subtitle: string;
  items: string[];
}

export interface ArcadeTrainingCard {
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  tags: string[];
  links?: {
    label: string;
    href: string;
  }[];
}

export interface ArcadeGame {
  title: string;
  status: string;
  engine: string;
  description: string;
  tags: string[];
}

export interface QuestLogEntry {
  code: string;
  title: string;
  description: string;
}

export const arcadeStats: ArcadeStat[] = [
  { label: "Mode", value: "ARCADE PORTFOLIO" },
  { label: "Focus", value: "GAME DEV + DESIGN" },
  { label: "Engines", value: "UNITY / UNREAL / GODOT" },
  { label: "Status", value: "IN DEVELOPMENT" },
];

export const arcadeFocusAreas: ArcadeFocusArea[] = [
  {
    title: "Game Development",
    subtitle: "Unity + Unreal",
    items: [
      "Gameplay loops, input, win/lose states, collisions and object interactions.",
      "Unity scripting with C# plus Unreal prototyping with Blueprints.",
      "Engine experiments documented with short clips, notes and build status.",
    ],
  },
  {
    title: "Game Design",
    subtitle: "Mechanics + Narrative",
    items: [
      "Core loop thinking: challenge, reward, pacing and readability.",
      "Worldbuilding, transmedia narrative and interactive storytelling.",
      "Level blockouts, player pathing and moment-to-moment decision points.",
    ],
  },
  {
    title: "Game UI / Web",
    subtitle: "Playable Presentation",
    items: [
      "HUD, menus, overlays and pixel-styled presentation systems.",
      "Browser-ready prototype pages with status, controls and changelog.",
      "Frontend polish applied to game showcases and interactive demos.",
    ],
  },
];

export const arcadeTraining: ArcadeTrainingCard[] = [
  {
    title: "Unity Game Programming",
    subtitle: "UTN BA - Expert Track",
    description:
      "University expert track focused on Unity technologies and C# programming for building complete game experiences.",
    items: [
      "Unity editor workflow, components, scenes, graphics, audio and UI.",
      "C# gameplay scripting for input, timers, object creation/destruction and level changes.",
      "Initial and advanced modules covering physics, animations, AI, terrains, optimization and Unity 2D.",
    ],
    tags: ["Unity", "C#", "120h", "UTN BA"],
    links: [
      {
        label: "Certification",
        href: "https://sceu.frba.utn.edu.ar/e-learning/panel/document/validator/5a6a66ff-d210-4cc7-aa1a-6bc0711443a1",
      },
    ],
  },
  {
    title: "Unreal Engine Workflow",
    subtitle: "Game Development Track",
    description:
      "Training focused on building playable scenes in Unreal Engine through visual scripting, modular logic and data-aware systems.",
    items: [
      "Blueprints, variables, events, functions, macros and clean logic patterns.",
      "Core classes: Actor, Pawn, Character, GameMode, GameState, PlayerController and HUD.",
      "Widgets, collisions, triggers, health systems, DataTables, level blockout, set dressing and Sequencer.",
    ],
    tags: ["Unreal", "Blueprints", "HUD", "Level Design"],
  },
  {
    title: "Narrative & Game Design",
    subtitle: "Interactive Storytelling",
    description:
      "Game design layer focused on contemporary narrative, worldbuilding and interactive digital experiences.",
    items: [
      "Transmedia theory and convergence: stories expanded across multiple platforms.",
      "Cinematic language: framing, montage, sound and staging for visual storytelling.",
      "Worldbuilding, interactive narrative and the role of the player/audience in shaping the experience.",
    ],
    tags: ["Game Design", "Narrative", "Worldbuilding", "Transmedia"],
  },
];

export const arcadeSkills: ArcadeSkill[] = [
  {
    title: "Game UI / HUD",
    status: "Unlocked",
    level: 4,
    description:
      "Interfaces, menus, overlays and readable feedback systems with a frontend mindset.",
  },
  {
    title: "Gameplay Prototyping",
    status: "Training",
    level: 3,
    description:
      "Small loops, player controls, win states and interaction tests for early builds.",
  },
  {
    title: "Game Design Systems",
    status: "Training",
    level: 4,
    description:
      "Mechanics, rules, progression, narrative framing and readable player choices.",
  },
  {
    title: "Level Blockout",
    status: "Training",
    level: 3,
    description:
      "Early level shapes, traversal rhythm, pacing, landmarks and player guidance.",
  },
  {
    title: "Unreal Workflow",
    status: "Training",
    level: 3,
    description:
      "Blueprints, core classes, widgets, DataTables, blockouts and playable scene iteration.",
  },
  {
    title: "Unity / C# Workflow",
    status: "Unlocked",
    level: 4,
    description:
      "Unity editor, components, gameplay scripting, UI, physics, animation and game-state logic.",
  },
  {
    title: "Web Game Publishing",
    status: "Next Quest",
    level: 2,
    description:
      "Playable browser demos, lightweight game pages, changelogs and build showcases.",
  },
];

export const arcadeGames: ArcadeGame[] = [
  {
    title: "Unreal Prototype Reel",
    status: "Footage Slot",
    engine: "Unreal Engine",
    description:
      "A neon-framed space for future Unreal clips, movement tests and level experiments.",
    tags: ["3D", "Prototype", "Video"],
  },
  {
    title: "Web Arcade Slot",
    status: "In Planning",
    engine: "Astro / Canvas",
    description:
      "A future playable browser experiment with retro input, score and restart flow.",
    tags: ["Web", "Playable", "16-bit UI"],
  },
  {
    title: "Design Case Study",
    status: "Notes Slot",
    engine: "Game Design",
    description:
      "A future breakdown for mechanics, level flow, player feedback and iteration decisions.",
    tags: ["Design", "Loop", "UX"],
  },
];

export const questLog: QuestLogEntry[] = [
  {
    code: "Q-01",
    title: "Define Arcade Identity",
    description:
      "Build a separate game-dev mode with speed lines, checkerboard rhythm and neon console energy.",
  },
  {
    code: "Q-02",
    title: "Collect First Prototype Clips",
    description:
      "Capture short Unreal footage and present it inside a 16/32-bit arcade monitor frame.",
  },
  {
    code: "Q-03",
    title: "Publish First Playable",
    description:
      "Add a small browser game or prototype with a clear status, controls and changelog.",
  },
];
