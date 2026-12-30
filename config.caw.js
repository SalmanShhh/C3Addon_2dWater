import {
  ADDON_CATEGORY,
  ADDON_TYPE,
  PLUGIN_TYPE,
  PROPERTY_TYPE,
} from "./template/enums.js";
import _version from "./version.js";
export const addonType = ADDON_TYPE.BEHAVIOR;
export const type = PLUGIN_TYPE.OBJECT;
export const id = "salmanshh_2dwater";
export const name = "2DWater";
export const version = _version;
export const minConstructVersion = "r450";
export const author = "SalmanShh";
export const website = "https://www.construct.net";
export const documentation = "https://www.construct.net";
export const description = "Interactive 2D water for Sprites and Tiled Backgrounds with ripples, auto-waves, Physics splashes, and expressions to float objects on the surface.";
export const category = ADDON_CATEGORY.GENERAL;

export const hasDomside = false;
export const files = {
  extensionScript: {
    enabled: false, // set to false to disable the extension script
    watch: true, // set to true to enable live reload on changes during development
    targets: ["x86", "x64"],
    // you don't need to change this, the build step will rename the dll for you. Only change this if you change the name of the dll exported by Visual Studio
    name: "MyExtension",
  },
  fileDependencies: [],
  remoteFileDependencies: [
    // {
    //   src: "https://example.com/api.js", // Must use https:// or same-protocol // URLs. http:// is not allowed.
    //   type: "" // Optional: "" or "module". Empty string or omit for classic script.
    // }
  ],
  cordovaPluginReferences: [],
  cordovaResourceFiles: [],
};

// categories that are not filled will use the folder name
export const aceCategories = {
  Water: "Water",
  Auto_Waves: "Auto-waves",
  Physics_Splashes: "Physics splashes",
  Performance: "Performance",
  // Superseded ACEs. Never delete or rename them: existing projects use them.
  Deprecated: "Deprecated",
};

export const info = {
  // icon: "icon.svg",
  Set: {
    // COMMON to all
    CanBeBundled: true,
    IsDeprecated: false,
    GooglePlayServicesEnabled: false,

    // BEHAVIOR only
    IsOnlyOneAllowed: true,

    // PLUGIN world only
    IsResizable: false,
    IsRotatable: false,
    Is3D: false,
    HasImage: false,
    IsTiled: false,
    SupportsZElevation: false,
    SupportsColor: false,
    SupportsEffects: false,
    MustPreDraw: false,

    // PLUGIN object only
    IsSingleGlobal: false,
  },
  // PLUGIN only
  AddCommonACEs: {
    Position: false,
    SceneGraph: false,
    Size: false,
    Angle: false,
    Appearance: false,
    ZOrder: false,
  },
};

// Projects store these by id, so ids must never change. The order must match the
// destructuring in the constructor of src/runtime/instance.js. Do not add
// PROPERTY_TYPE.GROUP: Construct only supports groups in plugins, and selecting an
// object whose behavior has one crashes the editor.
export const properties = [
  {
    type: PROPERTY_TYPE.CHECK,
    id: "enabled",
    name: "Enabled",
    desc: "Turn the water on or off. While off, the surface freezes and uses almost no CPU.",
    options: { initialValue: true },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "tension",
    name: "Tension",
    desc: "How springy the surface is. Low is slow and heavy, high is fast and tight. Usually 0.005 to 0.1.",
    options: { initialValue: 0.025 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "dampening",
    name: "Dampening",
    desc: "How quickly the water calms down. Low keeps moving for longer, high is thick like honey or lava. Usually 0.005 to 0.1.",
    options: { initialValue: 0.025 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "spread",
    name: "Spread",
    desc: "How fast ripples travel sideways, from 0 to 0.5.",
    options: { initialValue: 0.25 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "maxWaveHeight",
    name: "Max wave height",
    desc: "The furthest the surface can move up or down, in pixels. Stops big splashes from spiking. 0 means no limit. With auto-waves on, use at least their magnitude.",
    options: { initialValue: 0, minValue: 0 },
  },

  {
    type: PROPERTY_TYPE.CHECK,
    id: "autoWaves",
    name: "Auto-waves",
    desc: "Make waves roll across the surface all the time, without any events.",
    options: { initialValue: false },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "magnitude",
    name: "Wave magnitude",
    desc: "Height of the waves, in pixels. Spread flattens waves, so if they look too low, raise this or lower Spread.",
    options: { initialValue: 20 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "period",
    name: "Wave period",
    desc: "Time for one wave to pass, in seconds. Lower is faster, 0 freezes the waves.",
    options: { initialValue: 2 },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "waveLength",
    name: "Wave length",
    desc: "Distance from one wave to the next, in pixels. Longer waves also look higher.",
    options: { initialValue: 400 },
  },

  {
    type: PROPERTY_TYPE.CHECK,
    id: "autoPhysicsForce",
    name: "Physics splashes",
    desc: "Splash automatically when an object with the Physics behavior enters the water. To leave an object out, set its splash strength to 0 with the Set object splash action.",
    options: { initialValue: true },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "physicsForceMultiplier",
    name: "Splash strength",
    desc: "How hard Physics objects splash. The falling speed is multiplied by this.",
    options: { initialValue: 0.05 },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "physicsSurfaceRadius",
    name: "Splash radius",
    desc: "How far each splash reaches to either side, in pixels.",
    options: { initialValue: 20 },
  },

  {
    type: PROPERTY_TYPE.INTEGER,
    id: "meshColumns",
    name: "Mesh columns",
    desc: "Surface detail. More columns are smoother but use more CPU. Fewer columns also flatten waves and carry ripples further. At least 2.",
    options: { initialValue: 64, minValue: 2 },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "meshRows",
    name: "Mesh rows",
    desc: "Vertical mesh detail. Only the top row moves, so 2 is enough for most projects.",
    options: { initialValue: 2, minValue: 2 },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "spreadPassCount",
    name: "Spread passes",
    desc: "How many times ripples spread each step, from 1 to 16. Lower uses less CPU, good for background water.",
    options: { initialValue: 7, minValue: 1, maxValue: 16 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "idleThreshold",
    name: "Idle threshold",
    desc: "Water moving slower than this goes to sleep to save CPU. 0 means it never sleeps. Not used while auto-waves or Physics splashes are on.",
    options: { initialValue: 0.01 },
  },
];
