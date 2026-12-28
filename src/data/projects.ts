// all of this is from each repos readme on my github
// if i change a repo update it here too

export interface ProjectImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ArchLayer {
  name: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  featured: boolean;
  images?: ProjectImage[];
  stack: string[];
  github: string;
  download?: { label: string; href: string };
  overview: string;
  why?: string;
  how: string;
  architecture: ArchLayer[];
  features: string[];
  roadmap?: string[];
}

const gh = (repo: string) => `https://github.com/noahkhetani/${repo}`;

export const projects: Project[] = [
  {
    slug: "ember-ide",
    name: "Ember IDE",
    tagline: "My own code editor. Small, local-first, no telemetry and no cloud.",
    status: "In progress",
    featured: true,
    images: [
      { src: "/shots/ember.jpg", alt: "Ember with its own source open: file tree on the left, Editor.tsx in the editor" },
    ],
    stack: ["TypeScript", "Electron", "React", "CodeMirror 6", "Zustand", "Zod"],
    github: gh("ember-ide"),
    overview:
      "Ember is a lightweight code editor built with Electron, React and CodeMirror 6. It's desktop only and works on your local files. Nothing gets sent anywhere.",
    why:
      "I wanted an editor that opens fast, stays out of the way, and keeps everything on my own machine.",
    how:
      "All the real work happens in Electron's main process: the canonical text of each file, undo and redo, and every write to disk. The React side is a thin view that asks main for changes over a typed IPC bridge. Files carry an etag (modified time plus size), so if something else writes to a file at the same time, Ember notices instead of overwriting it.",
    architecture: [
      { name: "Electron main", detail: "IPC, menus, the file watcher, the terminal and git." },
      { name: "Renderer", detail: "Vite and React UI with the CodeMirror editor and a Zustand store." },
      { name: "ipc-schema", detail: "Zod schemas that define every message between main and the renderer." },
      { name: "vfs", detail: "The only code that writes to disk. Atomic writes and a chokidar watcher." },
      { name: "document-store", detail: "The canonical document model, including undo and redo." },
    ],
    features: [
      "Syntax highlighting for JS/TS, JSON, CSS, HTML, Markdown and Python",
      "Autocomplete, bracket matching, folding, find and replace",
      "File explorer with create, rename and delete",
      "Project-wide search with case-sensitive and regex modes",
      "Git panel: staged and unstaged changes, inline diffs, commit",
      "Built-in terminal, command palette and split editors",
      "Dark and light themes",
      "Reloads files changed outside the editor, and asks first if you have unsaved edits",
    ],
  },
  {
    slug: "genesis",
    name: "Genesis",
    tagline: "A world sim where hundreds of little agents survive, trade, fight and slowly form civilizations.",
    status: "Work in progress",
    featured: true,
    images: [
      { src: "/shots/genesis.jpg", alt: "A freshly generated Genesis island with biomes, rivers, a snow peak and hundreds of agents" },
      { src: "/shots/genesis-zoom.jpg", alt: "Zoomed in on Genesis: agents spread across forest, mountain and lake tiles" },
    ],
    stack: ["JavaScript", "Canvas 2D", "ES modules"],
    github: gh("Genesis"),
    overview:
      "Genesis (it calls itself EVOLVE once it's running) is a browser simulation. Agents run around a procedurally generated island where they gather, reproduce, fight and evolve. Once enough social agents cluster together, they form a civilization with its own territory and diplomacy.",
    how:
      "The world comes from a single seed in seven steps: a height map, temperature, moisture, 13 biomes, rivers that flow downhill from the mountains, resources, and a walkability pass. Each agent runs a priority list (rest, find food, attack, flee, reproduce, gather, wander) and finds its neighbours through a spatial hash grid so the lookups stay cheap.",
    architecture: [
      { name: "World generation", detail: "Simplex noise, a seeded random generator, 13 biomes, rivers and resources." },
      { name: "Agent system", detail: "AI, movement, reproduction and death, with heritable traits like speed, strength and aggression." },
      { name: "Civilizations", detail: "Form once 6+ social agents cluster. Territory, shared resources, peace, alliances and war." },
      { name: "Events", detail: "Wildfires, plague, floods, droughts and resource booms, roughly every 100 seconds." },
      { name: "Renderer and UI", detail: "Canvas 2D renderer, pan and zoom camera, minimap and an inspector for agents and civs." },
    ],
    features: [
      "Procedurally generated island from a seed",
      "Agents with heritable traits that drift over generations",
      "Civilizations that claim territory and go to war",
      "Random world events",
      "Click any agent or civ to inspect it",
      "Speed control from 0.25x to 20x",
    ],
  },
  {
    slug: "browseros-lite",
    name: "BrowserOS Lite",
    tagline: "A desktop that runs in a browser tab, with windows, a file manager and a terminal. Plain HTML, CSS and JavaScript.",
    status: "Working",
    featured: true,
    images: [
      { src: "/shots/browseros.jpg", alt: "BrowserOS Lite on a green desktop with Files, Notes and Terminal windows open" },
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    github: gh("BrowserOS"),
    overview:
      "BrowserOS Lite is a small desktop environment that lives in one browser tab. It has its own window manager, a taskbar and start menu, and four apps: Notes, Terminal, Files and Settings. No frameworks and no backend.",
    why: "Mostly to see how far plain HTML, CSS and JavaScript could go without a framework.",
    how:
      "Everything is client side. The filesystem is fake and stored in localStorage, and it's shared between apps, so a folder made in the Terminal shows up in Files straight away. Notes and settings are saved the same way, so they're still there after a refresh.",
    architecture: [
      { name: "Window manager", detail: "Dragging, resizing, focus and stacking, minimize, maximize and close." },
      { name: "Desktop shell", detail: "Desktop icons, right-click menu, taskbar, searchable start menu and clock." },
      { name: "Apps", detail: "Notes, Terminal, Files and Settings, each in its own module." },
      { name: "Filesystem", detail: "A simulated filesystem in localStorage that every app shares." },
    ],
    features: [
      "Draggable, resizable windows",
      "Terminal with history, tab completion and file commands",
      "Notes that save as you type",
      "File manager with create, rename and delete",
      "Wallpapers, accent colours and a dark mode",
    ],
    roadmap: ["More apps", "A better filesystem", "A browser app", "Plugin support"],
  },
  {
    slug: "paper-minecraft",
    name: "Paper Minecraft",
    tagline: "A 2D Minecraft with most of the real game's features added, built on Griffpatch's Paper Minecraft.",
    status: "Playable online",
    featured: true,
    images: [
      { src: "/shots/paper-minecraft.jpg", alt: "In-game in Paper Minecraft: Steve standing on a snowy beach next to sugar cane and a tree", width: 1440, height: 810 },
    ],
    stack: ["TurboWarp", "Python", "Node.js"],
    github: gh("Paper-minecraft"),
    download: { label: "Play it online", href: "https://paper-minecraft-jl6r.onrender.com/" },
    overview:
      "I saw Paper Minecraft on Scratch by Griffpatch, but it lacked so many things, so I made my own version. It's a 2D Minecraft with most of the features from the real game added. His version has 196 items and blocks and 15 mobs. Mine has about 1,470 items and blocks, over 120 new mobs, and things his never had, like the End, netherite, enchanting and brewing.",
    why:
      "As one exported file the game is a 46 MB blob with thousands of blocks, so before I could add anything I had to make it readable.",
    how:
      "The project lives as a plain project.json plus its assets, and that's where I make changes. Python tools turn any sprite's blocks into readable pseudocode, rename variables and add comments. A small player built with the TurboWarp packager runs it in the browser, and it's hosted on Render so anyone can play.",
    architecture: [
      { name: "Project source", detail: "project.json and every costume and sound, split out so it can be edited." },
      { name: "Tools", detail: "Python helpers: a block decompiler, a variable renamer and a comment injector." },
      { name: "Player", detail: "Builds and serves a plain HTML version of the game with the TurboWarp packager." },
      { name: "Docs", detail: "Which sprite does what, plus write-ups for crafting, enchanting, brewing, villager trading and more." },
    ],
    features: [
      "The End, with the Ender Dragon, shulkers and elytra",
      "Netherite, copper and the smithing table",
      "A bigger Nether: piglins, blazes, ghasts, striders, crimson and warped forests",
      "Over 120 new mobs and variants, from horses and camels to the Warden and the Wither",
      "Enchanting, anvils, brewing and potions, with enchant levels like Sharpness I to V",
      "Villager trading, fishing, boats, maps and 97 advancements",
      "New biomes, caves and structures like cherry groves, the deep dark and woodland mansions",
      "Play it in the browser, no install",
    ],
  },
  {
    slug: "minimal-modeler",
    name: "Minimal Modeler",
    tagline: "A small 3D modeller I built to learn how CAD and 3D software work under the hood.",
    status: "Windows installer available",
    featured: false,
    stack: ["Python", "PyOpenGL", "NumPy", "Electron", "React", "Tailwind"],
    github: gh("Minimal-Modeler"),
    download: { label: "Download for Windows", href: "https://github.com/noahkhetani/Minimal-Modeler/releases/latest" },
    overview:
      "Minimal Modeler is a small 3D modeller written in Python with PyOpenGL. It has an Electron, React and Tailwind start screen on top for managing projects and remapping keys.",
    why: "I wanted to understand how 3D and CAD software actually works, so I built a tiny one.",
    how:
      "The start screen and the modeller don't talk over a socket. They share files in one folder: the start screen writes projects and keybinds there, then launches the modeller with the project file, and the modeller reads the same files.",
    architecture: [
      { name: "Start screen", detail: "Electron, React and Tailwind. Make, open and delete projects, edit keybinds, launch." },
      { name: "Scene graph", detail: "Composite pattern with cubes, spheres, hierarchical nodes and a snowman." },
      { name: "Camera and picking", detail: "Matrix-based trackball camera, and ray picking against bounding boxes." },
      { name: "Projects", detail: "Each project is a JSON scene file, saved and loaded from the modeller." },
    ],
    features: [
      "Add, move, scale, recolour and delete objects",
      "Trackball camera with no gimbal lock",
      "Click to select with ray picking",
      "Two-light shading and a wireframe toggle",
      "Undo and redo",
      "Every key can be rebound",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
