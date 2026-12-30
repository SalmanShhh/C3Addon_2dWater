# 2DWater — Water Behavior Guide

**2DWater** is a Construct 3 behavior that turns any **Tiled Background** or **Sprite** into water with a moving surface. Splash it with one action, let Physics objects splash it by themselves, or turn on auto-waves for water that never stops rolling. Expressions tell you where the surface is, so other objects can float on it.

---

## Table of Contents

1. [Core Concepts](#1-core-concepts)
2. [Project Setup](#2-project-setup)
3. [Properties Reference](#3-properties-reference)
4. [Simulation Physics](#4-simulation-physics)
5. [Auto-Waves](#5-auto-waves)
6. [Physics Splashes](#6-physics-splashes)
7. [Mesh Control](#7-mesh-control)
8. [Performance & Idle Detection](#8-performance--idle-detection)
9. [Actions Reference](#9-actions-reference)
10. [Conditions Reference](#10-conditions-reference)
11. [Expressions Reference](#11-expressions-reference)
12. [Triggers Reference](#12-triggers-reference)
13. [System Use Cases](#13-system-use-cases)
14. [Game Use Cases](#14-game-use-cases)
15. [C3 Debugger](#15-c3-debugger)
16. [Scripting (C3 Script / JavaScript)](#16-scripting-c3-script--javascript)
17. [Tips and Common Mistakes](#17-tips-and-common-mistakes)
18. [Upgrading from Earlier Versions](#18-upgrading-from-earlier-versions)

---

## 1. Core Concepts

### The problem this addon solves

Creating believable water in Construct 3 normally involves either hand-animated sprites (which can't respond to in-game events), shader effects (which require WebGL knowledge and can't easily feed back surface positions to game logic), or full physics simulations (far too expensive for a decorative surface). 2DWater sits in the sweet spot: a lightweight 1D spring chain simulates only the top edge of the object, and the result is applied to a mesh that C3 already knows how to render. No shader code, no extra objects, one behavior on one existing sprite or background tile.

### Key design decisions

- **One behavior, one surface.** Each instance of the behavior manages exactly one host object, and only one 2DWater behavior can be attached to any given object. Attach the behavior to as many separate water objects as you need.
- **Mesh deformation is bounds-driven.** The behavior writes mesh points against the host object's current bounding box every tick. Moving or resizing the host moves the water with it; there is no separate helper object to keep in sync.
- **Water goes to sleep.** When the surface settles, the behavior stops working until the next splash, which saves CPU. This only happens while both **Auto-waves** and **Physics splashes** are off.
- **Physics splashes are optional.** They are on by default. For purely decorative water, turn them off so the water can go to sleep.
- **Objects can have their own splash.** Picked instances use their own setting first, then the setting of their object, then the default **Splash strength** and **Splash radius**.

### Key concepts at a glance

| Term | Meaning |
|---|---|
| **Column** | One simulated spring point on the top edge of the water object. More columns = smoother but more expensive. |
| **Tension** | Spring stiffness — how hard each column pulls back toward its rest position. |
| **Dampening** | Energy decay — how quickly oscillation dies down. Think viscosity. |
| **Spread** | Lateral propagation rate — how fast a disturbance travels horizontally to neighbouring columns. |
| **Auto-waves** | Waves that roll across the surface all the time, without any events. |
| **Splash strength** | How hard Physics objects splash. Their falling speed is multiplied by this. |
| **Splash radius** | How far a splash reaches to either side. |
| **Physics Overlap** | The overlap check between a Physics object and the water object's bounds that triggers an automatic splash. |

### Scenarios where this addon excels

- **Decorative background water** — rivers, lakes, or ocean panels that either ripple on their own using auto-waves or sleep while Physics splashes are off.
- **Interactive platformer puddles** — a player lands, and the puddle responds with a splash that radiates outward. Use the **Splash** action at the player's X.
- **Falling objects** — any Physics-behavior object (a rock, a crate, a fish) that hits the water surface automatically triggers a splash sized by its vertical velocity. No event sheet code required.
- **Lava / acid / goo** — tweak tension and dampening for heavy, slow-moving surfaces rather than water. The physics model is material-agnostic.
- **Surface tracking** — the `SurfaceY` expression returns the live world-Y of the water at any X coordinate. Attach floating objects, draw buoyancy sprites, or test whether a character is submerged.
- **Cutscenes and transitions** — enable auto-waves programmatically when a scene starts, then disable them when it ends, without touching the project's Physics simulation at all.
- **Multiple water bodies** — deep water in the background with slow, wide waves; shallow water in the foreground with tight, rapid ripples. Each instance carries its own parameters.

---

## 2. Project Setup

### Step 1 — Add the behavior

1. In the Construct 3 editor, place a **Tiled Background** or **Sprite** object on your layout and size it to match your water body.
2. Right-click the object in the Objects panel → **Edit behaviors** → **Add behavior** → search for **2DWater** → click Add.
3. The behavior appears in the Properties Bar under the object. You can set all parameters here before running the project.

> **Note:** Only one 2DWater behavior can be attached to any single object. To have multiple water surfaces, place multiple objects and attach one behavior to each.

### Step 2 — Set the initial shape

The water starts flat. Every column begins aligned to the top edge of the host object when the mesh is created. For most setups you do not need to do anything else.

> **Tip:** If you resize or scale the host at runtime, the written mesh points already follow the current bounding box automatically. Use **Set performance property** (Mesh columns) only when you want a different simulation density, not just because the object changed size.

### Step 3 — Your first splash

Add this to the event sheet to make the water respond when the player lands:

```
Event: Player → On landed (Platform behavior)
  Action: Water → Splash -> X: Player.X, Strength: 40, Radius: 40
  // Positive strength pushes the surface down, negative pushes it up.
```

### Step 4 — Verify it looks right

Run the project. The water should dip at the player's X position, then ripple outward and calm down. If the ripples die too fast, reduce **Dampening**. If they feel stiff, reduce **Tension**. If they barely travel, increase **Spread** or **Spread passes**.

### Step 5 — (Optional) Turn on auto-waves

Tick **Auto-waves** in the Properties Bar to make waves roll across the water all the time. Adjust **Wave magnitude**, **Wave period** and **Wave length** to taste.

### See it working

Open `examples/2D Water Feature Tour.c3p` in Construct 3. Each layout shows one feature with a few commented events: splashes, auto-waves, floating objects, Physics splashes, splash per object, water feel, Physics floating and performance.

---

## 3. Properties Reference

| Property | Default | Description |
|---|---|---|
| **Enabled** | on | Turns the water on or off. While off, the surface freezes and uses almost no CPU. |
| **Tension** | `0.025` | How springy the surface is. Low (0.005–0.015) is slow and heavy, high (0.05+) is fast and tight. |
| **Dampening** | `0.025` | How quickly the water calms down. Low keeps moving for longer, above 0.1 is thick like honey or lava. |
| **Spread** | `0.25` | How fast ripples travel sideways, from 0 to 0.5. Higher values can make the water unstable. |
| **Max wave height** | `0` | The furthest the surface can move up or down, in pixels. Stops big splashes from spiking. `0` means no limit. |
| **Auto-waves** | off | Makes waves roll across the surface all the time, without any events. |
| **Wave magnitude** | `20` | Height of the auto-waves, in pixels, before **Spread** flattens them. See [Auto-Waves](#5-auto-waves). |
| **Wave period** | `2` | Time for one wave to pass, in seconds. Lower is faster, `0` freezes the waves. |
| **Wave length** | `400` | Distance from one wave to the next, in pixels. |
| **Physics splashes** | on | Objects with the Physics behavior splash automatically when they enter the water. |
| **Splash strength** | `0.05` | How hard Physics objects splash. Their falling speed is multiplied by this. |
| **Splash radius** | `20` | How far each Physics splash reaches to either side, in pixels. |
| **Mesh columns** | `64` | Surface detail. More columns are smoother but use more CPU. At least 2. |
| **Mesh rows** | `2` | Vertical mesh detail. Only the top row moves, so 2 is enough for most projects. |
| **Spread passes** | `7` | How many times ripples spread each step, from 1 to 16. Lower uses less CPU. |
| **Idle threshold** | `0.01` | Water moving slower than this goes to sleep to save CPU. `0` means it never sleeps. |

To change these while the game runs, use **Set water property**, **Set wave property**, **Set splash property** and **Set performance property**. Each one has a dropdown to choose the property.

---

## 4. Simulation Physics

### How the spring-damper works

The 2DWater simulation treats the top edge of the host object as a row of independent vertical springs. Each spring (column) stores a **displacement** (how far it has moved from rest) and a **velocity** (how fast it is moving). Every tick, two passes run:

1. **Spring-damper pass** — Each column's acceleration is computed as:

   ```
   acceleration = −tension × displacement − dampening × velocity
   ```

   This is a classic [damped harmonic oscillator](https://en.wikipedia.org/wiki/Harmonic_oscillator). `tension` acts as the spring constant (k) and `dampening` acts as the damping coefficient (c). The column velocity and displacement are then updated by that acceleration.

2. **Spread pass** — Each column computes the height difference to its left and right neighbours and transfers a fraction (`spread`) of that difference as a velocity impulse. This is repeated `spreadPassCount` times per tick to allow disturbances to propagate further.

After both passes, the mesh points are written to the C3 world, and the renderer draws the deformed object.

### Tuning the feel

| Effect desired | Adjust |
|---|---|
| Waves die out quickly | Increase Dampening |
| Waves ring for a long time | Decrease Dampening |
| Ripples are fast and tight | Increase Tension |
| Ripples are slow and rolling | Decrease Tension |
| Disturbance stays localised | Decrease Spread or Spread passes |
| Disturbance travels far | Increase Spread or Spread passes |
| Thick lava / oil feel | High Dampening (0.08+), Low Tension (0.005–0.01), Low Spread |
| Choppy sea | High Tension (0.05+), Low Dampening (0.005–0.01), High Spread |

### Making a splash

```
Event: Mouse → On left button clicked
  Action: Water → Splash -> Mouse.X, 30, 30
  // Pushes the surface down at the mouse, 30 pixels to each side.
```

**Strength** is how hard the surface is pushed. Positive pushes it down, like something landing, and negative pushes it up, like something surfacing. With the default settings the dip is roughly as many pixels deep as the strength, so 5 to 50 suits most games.

### Capping surface displacement (Max Wave Height)

A single large impulse — a heavy Physics object hitting fast, or a strong **Splash** action — can drive one column far past the rest of the surface, producing a tall, narrow spike that shoots above the water body. The **Max Wave Height** property (and the matching **Set water property** action) caps how far any column may move from rest, in **both** directions (peak height above the surface and trough depth below it). When a column reaches the cap, the extra velocity still pushing it further is discarded, so energy does not keep building against the limit and ring.

`0` disables the cap (the default). Any positive value is the maximum displacement in pixels.

**Set a cap in the editor, or once at start of layout:**

```
Event: Start of layout
  Action: Water → Set water property -> Max wave height, 40
  // No column can rise more than 40px above (or sink 40px below) the rest surface,
  // even on a hard splash. Splashes stay lively but never spike off the top.
```

**Loosen or tighten the cap by context:**

```
Event: Boss slams into the pool
  Action: Water → Set water property -> Max wave height, 120
  // Allow a dramatic, tall splash for this one big moment.

Event: Boss fight ends
  Action: Water → Set water property -> Max wave height, 40
  // Back to a controlled surface. Lowering the cap trims any current spike immediately.
```

**Combining it with Physics splashes** (the common case for the spike problem):

```
Event: Start of layout
  Action: Water → Set Physics splashes enabled -> true
  Action: Water → Set splash property -> Strength, 0.05
  Action: Water → Set water property -> Max wave height, 50
  // Heavy, fast objects still splash, but the cap stops a fast impact from launching
  // a single column far above the surface.
```

> **Auto-waves:** the cap clamps *total* displacement from rest, including auto-wave motion. If you use auto-waves, set Max Wave Height to `0` (disabled) or to at least your wave **Magnitude**, otherwise the wave peaks get clipped flat.

> **Reading the cap:** the `MaxWaveHeight` expression returns the current cap in pixels (`0` when disabled).

### Why mesh rows must be at least 2

C3's mesh system requires a minimum of 2 rows. The simulation only deforms **row 0** (the top edge). Rows below that remain at their default positions, which creates the solid lower body of the water. If you increase `Mesh Rows`, the additional rows are evenly distributed between the top and bottom edges and remain static.

---

## 5. Auto-Waves

Auto-waves continuously drive sinusoidal oscillation on the surface without any events. This is ideal for ambient water that needs to look alive without game logic involvement.

### How the phase works

Each tick, a global `phase` accumulator advances by `dt / period`. This phase is fed into the sine function:

```
columnTarget = restHeight + sin((columnFraction × width / waveLength × 2π) − phase × 2π) × magnitude
```

Each column's target position oscillates independently based on its position along the surface. The result is a travelling wave that moves from left to right.

### Enabling auto-waves

Tick **Auto-waves** in the Properties Bar, or turn them on while the game runs:

```
Event: Start of layout
  Action: Water → Set auto-waves enabled -> true
  Action: Water → Set wave property -> Magnitude, 20
  Action: Water → Set wave property -> Period, 1.5
  Action: Water → Set wave property -> Wave length, 400
```

### If the waves look too low

**Spread** pulls neighbouring columns together, so it flattens auto-waves: the waves you see are lower than the magnitude you set. Short waves and fewer mesh columns are flattened the most. For big, clear waves, set **Spread** to about `0.05` and **Spread passes** to `3`, or raise **Wave magnitude** and **Wave length**.

### Interaction with manual forces

Auto-waves and splashes add together. You can have auto-waves running as a base layer while still triggering splashes. The spring-damper continues to apply dampening to the difference from the sinusoidal target, so the extra energy from a splash decays naturally on top of the wave motion.

### Bypassing idle detection

When auto-waves are active, idle detection is **not** evaluated. The behavior will keep ticking even if wave amplitude is tiny. Disable auto-waves when you no longer need them to allow the idle check to eventually halt ticking.

```
Event: Button clicked "Calm water"
  Action: Water → Set auto-waves enabled -> false
  // Idle detection now active; ticking will stop once all columns settle.
```

---

## 6. Physics Splashes

While **Physics splashes** is on, any object with the Physics behavior splashes when it enters the water. You don't need any events.

An object enters the water when its bounding box starts overlapping the water's bounding box. The strength of the splash is:

```
strength = falling speed × Splash strength
```

A rock falling at 300 pixels per second with a **Splash strength** of `0.05` makes a splash of strength 15.

### Changing all splashes

```
Event: Start of layout
  Action: Water → Set splash property -> Strength, 0.08
  Action: Water → Set splash property -> Radius, 30
```

### Giving an object its own splash

**Set object splash** makes heavy objects splash more and light ones less. A strength of `0` means the object makes no splash.

```
Event: Start of layout
  Action: Water → Set object splash -> Rock, Strength, 0.12, All instances
  Action: Water → Set object splash -> Rock, Radius, 42, All instances
  Action: Water → Set object splash -> Leaf, Strength, 0, All instances
```

**All instances** also covers instances created later. **Picked instances** changes only the instances picked by the event:

```
Event: Crate → On created
Condition: Crate → Is boss
  Action: Water → Set object splash -> Crate, Strength, 0.2, Picked instances
```

The object can be a family. If an object has several settings, the most specific one wins:

```
picked instance → object → default (Splash strength and Splash radius)
```

**Reset object splash** removes an object's own settings, so it uses the default again.

### Reacting to a splash

```
Event: Water → On Physics splash (0)
  // 0 means any object. Use a UID to react to one object only.
  Action: System → Create object SplashParticles at (Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX))
```

To do something with the object that made the splash, pick it with its own **Pick by unique ID** condition:

```
Event: Water → On Physics splash (0)
Condition: Crate → Pick by unique ID (Water.2DWater.ImpactUID)
  Action: Crate → Set opacity -> 60
```

> **Performance:** while Physics splashes are on, the water looks for Physics objects in the whole layout every tick. Turn them off for decorative or off-screen water.

---

## 7. Mesh Control

### Why you might change the mesh

The default 64 columns gives a smooth surface for most screen-width water. For narrow puddles (under 200px wide) you might drop to 16–32 columns. For very wide panoramic water (2000px+) you might increase to 128 or 256.

Rows are rarely changed at runtime. The main reason to increase rows is if you want to add perspective depth effects — a tallscreen water surface where the lower rows are also deformed by a shader or tween.

### Changing columns at runtime

```
Event: Player enters shallow water area
  Action: ShallowWater → Set performance property -> Mesh columns, 16
  // Wave state is linearly resampled — the ripple shape is preserved.
```

Wave state (displacement and velocity of each column) is **linearly resampled** when you change the column count. This means existing ripples survive the resize without snapping or glitching. However, a rebuild is not cheap — do not change mesh columns every tick.

### Changing rows at runtime

```
Event: Cinematic begins
  Action: Water → Set performance property -> Mesh rows, 4
  // Only the row count changes; columns and wave state are unaffected.
```

---

## 8. Performance & Idle Detection

### Idle detection

When the surface settles, the water goes to sleep, but only while **Auto-waves** and **Physics splashes** are both off. The next splash wakes it up.

The **Idle Threshold** property controls how sensitive idle detection is. The default `0.01` px/tick is appropriate for most uses. Set to `0` to disable idle detection entirely (e.g. for physics-driven surfaces that must always be responsive).

```
Event: Button "Freeze water"
  Action: Water → Set performance property -> Idle threshold, 0
  // The simulation will now tick forever even when perfectly calm.

Event: Button "Normal water"
  Action: Water → Set performance property -> Idle threshold, 0.01
```

### Checking idle state from the event sheet

```
Event: Water → Is idle
  Action: WaterGlowEffect → Set opacity -> 0
  // Turn off an effect when water is static.
```

### Spread passes

More spread passes per tick allow disturbances to travel farther within a single frame, which produces a smoother, more natural-looking propagation. Lower counts mean disturbances feel more "local" and die faster. For background water that never needs to propagate ripples far, dropping to 3–4 passes is a free performance saving.

```
Event: Water is background (far layer)
  Action: BgWater → Set performance property -> Spread passes, 3
  // Roughly halves the simulation cost vs. default of 7.
```

### Fixed-step simulation controls

The water simulation now runs on a fixed timestep with configurable catch-up limits. This keeps wave behavior consistent across variable frame rates while still allowing you to tune how aggressively the behavior catches up after frame hitches.

Use **Set performance property** with these two properties:

- **Simulation step** controls simulation granularity in seconds (clamped to `1/240..1/15`).
- **Max simulation steps per tick** controls catch-up budget per frame (clamped to `1..20`).

```
Event: Start of layout
  Action: Water → Set performance property -> Simulation step, 0.0166667
  Action: Water → Set performance property -> Max simulation steps per tick, 8
  // 60 Hz simulation with extra hitch recovery headroom.
```

> Tip: Lower fixed steps (e.g. 1/120) improve temporal precision but increase CPU cost. Higher max-steps values improve hitch recovery but can create heavier individual frames.

### Off-screen optimization pattern

For off-screen water, the biggest win is to disable every continuous system and force the surface to rest immediately. This removes both simulation work and Physics overlap scan work while the water is hidden.

If you still want ambient motion while off-screen, use **Set lightweight waves enabled**. In that mode the behavior only advances wave phase and rebuilds the surface directly, skipping spring and spread simulation.

Trade-offs of lightweight waves:

- Hidden ripple momentum does not continue simulating while the mode is active.
- Splashes are ignored while in this mode.
- Best used only while the water is off-screen.

Use a small hysteresis gap so the behavior does not rapidly toggle on/off near the viewport edge.

```
Event: Every 0.2 seconds
  Condition: Water is outside viewport + 200px margin
  Action: Water → Set lightweight waves enabled -> true
  Action: Water → Set Physics splashes enabled -> false
  Action: Water → Set performance property -> Spread passes, 2
  Action: Water → Set performance property -> Simulation step, 0.0333333
  Action: Water → Set performance property -> Max simulation steps per tick, 2
  // Keep auto-waves on if you want ambient continuity while hidden.

Event: Every 0.2 seconds
  Condition: Water is inside viewport + 100px margin
  Action: Water → Set lightweight waves enabled -> false
  Action: Water → Set performance property -> Spread passes, 7
  Action: Water → Set performance property -> Simulation step, 0.0166667
  Action: Water → Set performance property -> Max simulation steps per tick, 8
  Action: Water → Set Physics splashes enabled -> true
  // Only re-enable auto-waves if this water body should be ambient.
```

> Tip: If your project has many water instances, stagger checks (for example by UID modulo) so visibility logic itself does not spike one frame.

### Performance profiles

These presets are practical starting points. Apply them by state (near camera, far camera, hidden), not every tick.

| Profile | Target use | Mesh columns | Spread passes | Simulation step | Max simulation steps per tick | Auto-waves | Physics splashes |
|---|---|---:|---:|---:|---:|---|---|
| **Cinematic** | Foreground, gameplay-critical water | 64–128 | 8–12 | `1/60` | 8–12 | Optional | On |
| **Balanced** | Typical visible gameplay water | 32–64 | 4–8 | `1/60` | 4–8 | Optional | On near player |
| **Low-End / Off-Screen** | Background or hidden water | 8–32 visible, keep current when hidden | 1–3 | `1/30` | 1–3 | Off | Off |

When switching to hidden state, always pair profile changes with `Flatten Surface -> 100` so the sim can sleep immediately.

---

## 9. Actions Reference

### Water

| Action | Description |
|---|---|
| **Splash** `(X, Strength, Radius)` | Makes a splash anywhere along the surface. Works with any object, no Physics needed. Positive strength pushes down, negative pushes up. |
| **Flatten surface** `(Percentage)` | Instantly calms the water. `100` makes it completely flat, `50` halves the waves. |
| **Set enabled** `(Enabled)` | Turns the water on or off. While off, the surface freezes. |
| **Set water property** `(Property, Value)` | Changes **Tension**, **Dampening**, **Spread** or **Max wave height**. |

### Auto-waves

| Action | Description |
|---|---|
| **Set auto-waves enabled** `(Enabled)` | Turns the rolling waves on or off. |
| **Set wave property** `(Property, Value)` | Changes **Magnitude** (pixels), **Period** (seconds) or **Wave length** (pixels). |

### Physics splashes

| Action | Description |
|---|---|
| **Set Physics splashes enabled** `(Enabled)` | Turns automatic splashes from Physics objects on or off. |
| **Set splash property** `(Property, Value)` | Changes the default **Strength** or **Radius** of Physics splashes. |
| **Set object splash** `(Object, Property, Value, Apply to)` | Gives an object or family its own **Strength** or **Radius**, for all instances or only the picked ones. |
| **Reset object splash** `(Object, Apply to)` | Removes an object's own splash settings, so it uses the default again. |

### Performance

| Action | Description |
|---|---|
| **Set lightweight waves enabled** `(Enabled)` | Draws only the auto-waves and ignores splashes. Good for off-screen or background water. |
| **Set performance property** `(Property, Value)` | Changes **Mesh columns**, **Mesh rows**, **Spread passes** (1 to 16), **Idle threshold**, **Simulation step** (seconds, 1/240 to 1/15) or **Max simulation steps per tick** (1 to 20). |

---

## 10. Conditions Reference

| Condition | Description |
|---|---|
| **Is enabled** | True if the water is turned on. |
| **Are auto-waves enabled** | True if the rolling waves are turned on. |
| **Are Physics splashes enabled** | True if automatic Physics splashes are turned on. |
| **Is idle** | True if the water has settled and gone to sleep. It never settles while auto-waves or Physics splashes are on. |

---

## 11. Expressions Reference

Write the object name, the behavior name and then the expression, for example `Water.2DWater.SurfaceY(Boat.X)`.

| Expression | Description |
|---|---|
| `SurfaceY(x)` | Y position of the water surface at an X position. Returns the top of the water object if `x` is outside it. |
| `SurfaceAngle(x)` | Slope of the surface at an X position, in degrees. `0` is flat. Use it with **Set angle** to tilt floating objects. |
| `MaxWaveHeight` | The current max wave height, in pixels. `0` means no limit. |
| `MeshColumns` | The current number of mesh columns. |
| `ImpactX` | X position of the splash. Use in **On Physics splash**. |
| `ImpactForce` | How strong the splash was. Use in **On Physics splash**. |
| `ImpactUID` | UID of the object that entered the water. Use in **On Physics splash**. |

---

## 12. Triggers Reference

| Trigger | Description |
|---|---|
| **On Physics splash** `(Object UID)` | Triggered when an object with the Physics behavior enters the water. `0` triggers for any object, a UID only for that object. |

---

## 13. System Use Cases

### Simulation Control system

The simulation control system governs the spring-damper physics that make the water move. Its three tunable parameters — tension, dampening, and spread — can be changed at any time, even mid-simulation.

**Scenario A — Runtime parameter change on game event**

```
Event: Player picks up "Thick Potion" item
  Action: Water → Set water property -> Dampening, 0.12
  Action: Water → Set water property -> Tension, 0.008
  // Water becomes slow and viscous while the potion is active.

Event: Potion timer expires
  Action: Water → Set water property -> Dampening, 0.025
  Action: Water → Set water property -> Tension, 0.025
  // Restore normal water feel.
```

---

### Auto-Waves system

The auto-wave system generates continuous surface motion without event sheet actions every tick. It is ideal for any water body that should always look alive.

**Scenario A — Enable on layout start, disable in a cutscene**

```
Event: Start of layout
  Action: Water → Set auto-waves enabled -> true
  Action: Water → Set wave property -> Magnitude, 3
  Action: Water → Set wave property -> Period, 2

Event: Cutscene starts
  Action: Water → Set auto-waves enabled -> false
  // Water calms naturally due to dampening; no hard snap.
```

**Scenario B — Fade the waves in with a Tween**

Add the Tween behavior to the water and use its value tween:

```
Event: Player dives into water
  Action: Water → Tween value "waves" from 0 to 20 in 2 seconds

Event: Water → Is playing "waves" (Tween)
  Action: Water → Set wave property -> Magnitude, Water.Tween.Value("waves")
```

> Tip: Water never sleeps while auto-waves or Physics splashes are on. Turn both off when the water should eventually go still.

---

### Physics splashes

Objects with the Physics behavior splash by themselves. Use these events to react to a splash or change how it looks.

**Scenario A — Splash particle on any Physics splash**

```
Event: Water → On Physics splash (0)
  Action: Splash → Create object at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
  Action: Splash → Set angle -> -90  // upward burst
```

**Scenario B — Change the water-wide default splash rule**

```
Event: Start of layout
  Action: Water → Set Physics splashes enabled -> true
  Action: Water → Set splash property -> Strength, 0.04
  Action: Water → Set splash property -> Radius, 35
  // Everything uses this rule unless an object has its own splash setting.
```

**Scenario C — Make one object type splash harder**

```
Event: Start of layout
  Action: Water → Set object splash -> Boulder, Strength, 0.14, All instances
  Action: Water → Set object splash -> Boulder, Radius, 50, All instances
  // Every Boulder instance now creates a bigger splash than the default rule.
```

**Scenario D — Different effect for heavy vs. light impacts**

```
Event: Water → On Physics splash (0)
  Condition: Water.2DWater.ImpactForce > 15
    Action: BigSplash → Spawn at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
  Condition: Water.2DWater.ImpactForce <= 15
    Action: SmallSplash → Spawn at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
```

**Scenario E — Turn off Physics splashes when the level is paused**

```
Event: Game paused
  Action: Water → Set Physics splashes enabled -> false

Event: Game unpaused
  Action: Water → Set Physics splashes enabled -> true
```

> Tip: `ImpactForce`, `ImpactX`, and `ImpactUID` are only valid inside the `On Physics splash` handler. Reading them outside will return values from the previous splash.

---

### Surface Query system

`SurfaceY` lets you map any world X coordinate to the live position of the water surface. This feeds back into game logic — buoyancy, submerge detection, particle spawn positions.

**Scenario A — Floating object that rides the surface**

```
Event: Every tick
  Action: Cork → Set Y -> Water.2DWater.SurfaceY(Cork.X) - Cork.Height / 2
  // Keeps the cork's bottom edge touching the water surface.
```

**Scenario B — Submerge detection**

```
Event: Player.Y > Water.2DWater.SurfaceY(Player.X)
  Action: UnderwaterOverlay → Set visible -> true
  Action: Player → Apply underwater gravity modifier
```

**Scenario C — Soft buoyancy for a floating crate**

```
Event: Every tick
  Local variable: surfY = Water.2DWater.SurfaceY(Crate.X)
  Local variable: targetY = surfY - Crate.Height * 0.45
  Action: Crate → Set Y -> Crate.Y + (targetY - Crate.Y) * 0.12
  // Moves the crate partway toward the surface each tick for a soft floating motion.
```

> Tip: This is a simple non-Physics buoyancy trick. It is ideal for pickups, debris, and decorative objects that only need to look like they float.

**Scenario D — Stronger lift the deeper an object sinks**

```
Event: Every tick
  Local variable: surfY = Water.2DWater.SurfaceY(Barrel.X)
  Local variable: depth = (Barrel.Y + Barrel.Height * 0.5) - surfY
  Condition: depth > 0
  Action: Barrel → Set Y -> Barrel.Y - min(depth * 0.15, 4)
  // The deeper the barrel sinks below the surface, the more it gets pushed back up.
```

> Tip: Use the **Splash** action when the object first lands in the water so the entry splash and the later floating behaviour feel connected.

---

### Idle Detection system

Idle detection automatically halts the simulation when the surface has settled and no continuous system is keeping the behavior awake, saving CPU on calm water.

**Scenario A — Trigger an event when water calms**

```
Event: Water → Is idle
  Action: WaterShimmer → Set animation -> "Still"
  // Switch to a lightweight ambient animation when physics are inactive.
```

**Scenario B — Force water to always tick (e.g. for a live demo)**

```
Event: Start of layout
  Action: Water → Set performance property -> Idle threshold, 0
  // Disables idle check; simulation ticks every frame indefinitely.
```

---

## 14. Game Use Cases

### Use Case 1 — Simplest setup: a calm lake with auto-waves

**Scenario:** A top-down RPG has a decorative lake. It should gently undulate at all times but never needs to react to anything.

```
// Properties set in the editor:
// Auto-waves: ticked
// Wave magnitude: 10
// Wave period: 3
// Wave length: 400
// Spread: 0.05
// Spread passes: 3  (background water, saves CPU)
// Physics splashes: unticked

// No event sheet code needed at all.
```

> The behavior starts auto-waving immediately. Water with auto-waves never sleeps, which is what a background lake needs.

---

### Use Case 2 — Platformer: splash on player landing

**Scenario:** A side-scrolling platformer where the player can land on water platforms. The water dips at the landing point and ripples outward.

```
Event: Start of layout
  Action: Water → Set water property -> Max wave height, 24
  // A shallow puddle: even a long dash-jump landing can't spike higher than 24px.

Event: Player → On landed (Platform behavior)
  Condition: Player → Is overlapping Water
  Action: Water → Splash -> Player.X, 40, Player.Width / 2
  Action: SplashParticles → Spawn at -> Player.X, Water.2DWater.SurfaceY(Player.X)
```

> `Player.Width / 2` as the radius means the splash covers roughly the player's footprint.

> **Cap the splash to the puddle depth.** A fast fall (a long drop or a dash-jump) can shoot a thin spike out of a shallow puddle. Setting **Max Wave Height** to roughly the puddle's visible depth keeps even a hard landing contained, so the splash always reads as "in the puddle".

---

### Use Case 3 — Physics objects splash by themselves

**Scenario:** A puzzle game where crates and balls can be thrown into water. Each object should create a splash proportional to how fast it hits.

```
// Properties set in editor:
// Physics splashes: ticked
// Splash strength: 0.05
// Splash radius: 35

Event: Water → On Physics splash (0)
  Action: SplashEffect → Create at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
  Action: SplashSound → Play
```

> To change these while the game runs, use **Set splash property**.

---

### Use Case 3B — Rocks splash harder than coins, but one special coin splashes big

**Scenario:** A platformer has heavy rocks, light coins, and one magic coin that should create a large splash despite being small.

```
Event: Start of layout
  Action: Water → Set splash property -> Strength, 0.025
  Action: Water → Set splash property -> Radius, 20
  Action: Water → Set object splash -> Rock, Strength, 0.11, All instances
  Action: Water → Set object splash -> Rock, Radius, 44, All instances
  Action: Water → Set object splash -> MagicCoin, Strength, 0.09, All instances
  Action: Water → Set object splash -> MagicCoin, Radius, 36, All instances
  // Coins use the default splash. Rock and MagicCoin have their own.
```

> If MagicCoin is one instance of your Coin object, pick it first and choose **Picked instances** instead of **All instances**.

---

### Use Case 4 — Surface-following boat

**Scenario:** A small boat sprite should bob along the water surface, its Y position tracking the live wave height.

```
Event: Every tick
  Local variable: surfY = Water.2DWater.SurfaceY(Boat.X)
  Action: Boat → Set Y -> surfY - Boat.Height * 0.6
  Action: Boat → Set angle -> Water.2DWater.SurfaceAngle(Boat.X)
  // SurfaceAngle is the slope of the water, so the boat tilts with the waves.
```

---

### Use Case 4B — Foam emitter aligned to the wave normal

**Scenario:** A foam or spray emitter should point away from the water surface instead of always facing straight up.

```
Event: Every tick
  Local variable: surfY = Water.2DWater.SurfaceY(Foam.X)
  Action: Foam → Set position -> Foam.X, surfY
  Action: Foam → Set angle -> Water.2DWater.SurfaceAngle(Foam.X) - 90
  // The emitter points along the upward surface normal, so spray follows the wave face.
```

---

### Use Case 4C — Floating pickup with simple buoyancy

**Scenario:** A collectible chest or floating pickup should settle on the water surface and bob gently instead of sinking straight through.

```
Event: Pickup → Is overlapping Water
  Local variable: surfY = Water.2DWater.SurfaceY(Pickup.X)
  Local variable: targetY = surfY - Pickup.Height * 0.4
  Action: Pickup → Set Y -> Pickup.Y + (targetY - Pickup.Y) * 0.1
  Action: Pickup → Set angle -> Water.2DWater.SurfaceAngle(Pickup.X)
  // Position follows the surface slowly, so the object feels buoyant instead of glued in place.
```

> Use a smaller follow factor like `0.05` for heavy objects and a larger factor like `0.2` for light, floaty objects.

---

### Use Case 4D — Two-point buoyancy for a raft or plank

**Scenario:** A raft should not only float up and down, but also tilt correctly when one side of the wave is higher than the other.

```
Event: Every tick
  Local variable: leftX = Raft.X - Raft.Width * 0.35
  Local variable: rightX = Raft.X + Raft.Width * 0.35
  Local variable: leftY = Water.2DWater.SurfaceY(leftX)
  Local variable: rightY = Water.2DWater.SurfaceY(rightX)
  Action: Raft → Set Y -> ((leftY + rightY) * 0.5) - Raft.Height * 0.5
  Action: Raft → Set angle -> angle(leftX, leftY, rightX, rightY)
  // Sampling two points makes the raft follow both the average height and the local slope of the water.
```

> This usually looks better than sampling only the centre point, especially on long floating objects like logs, rafts, and bridges.

---

### Use Case 5 — Underwater submerge detection

**Scenario:** A 2D action game where falling into water triggers a "drowned" state.

```
Event: Player.Y + Player.Height * 0.5 > Water.2DWater.SurfaceY(Player.X)
  Condition: Player → Is not in "Drowned" state
  Action: Player → Set state -> "Drowned"
  Action: DrownedUI → Set visible -> true
  Action: Water → Splash -> Player.X, 15, 20
  // Small residual ripple as player sinks.
```

---

### Use Case 6 — Viscous lava pool

**Scenario:** A platformer level has a lava pool that moves very slowly and heavily.

```
Event: Start of layout
  Action: Lava → Set water property -> Tension, 0.005
  Action: Lava → Set water property -> Dampening, 0.1
  Action: Lava → Set water property -> Spread, 0.08
  Action: Lava → Set performance property -> Spread passes, 2
  Action: Lava → Set water property -> Max wave height, 18
  // Slow, thick, barely-propagating surface that bulges rather than splashes —
  // the cap stops a heavy rock from throwing a thin spike of lava into the air.

Event: Rock falls into Lava → On Physics splash (0)
  Action: Lava → Set splash property -> Strength, 0.2
  // Heavy impacts make bigger impressions despite the low tension.
```

> A low **Max Wave Height** reinforces the "heavy fluid" feel: even with a high splash strength the surface rises only a little, so impacts read as dense lava absorbing the blow rather than light water flicking upward.

---

### Use Case 7 — Storm sequence: dynamic wave intensity

**Scenario:** A ship game where a storm event causes waves to grow progressively larger. Use a variable for the wave size.

```
Global number WaveSize = 10

Event: Storm starts
  Action: Ocean → Set auto-waves enabled -> true
  Action: System → Set WaveSize to 10

Event: Every 2 seconds
Condition: Ocean → Are auto-waves enabled
  Action: System → Set WaveSize to min(WaveSize + 4, 50)
  Action: Ocean → Set wave property -> Magnitude, WaveSize

Event: Storm ends
  Action: Ocean → Set auto-waves enabled -> false
  // The water calms down by itself.
```

---

### Use Case 8 — Off-screen optimisation

**Scenario:** A large level has 6 water bodies. Only the ones on screen should simulate.

```
Event: Water is off screen
  Action: Water → Set Physics splashes enabled -> false
  Action: Water → Set auto-waves enabled -> false
  Action: Water → Set performance property -> Idle threshold, 999
  // With both continuous systems off, the next idle check snaps the surface to rest.

Event: Water enters screen
  Action: Water → Set performance property -> Idle threshold, 0.01
  Action: Water → Set Physics splashes enabled -> true
  // Restore normal idle threshold and turn Physics splashes back on.
```

---

### Use Case 9 — Save and restore wave state

**Scenario:** A game with a save system needs the water surface state to persist across sessions.

The behavior includes `_saveToJson` / `_loadFromJson` which C3 calls automatically as part of its snapshot/restore mechanism. No event sheet code is needed — as long as you use C3's built-in **Save game** and **Load game** actions, wave heights, velocities, and all parameters are preserved exactly.

> If you implement a custom save system, note that the behavior saves `height[]` and `speed[]` as arrays alongside all scalar parameters. Your custom loader will need to handle the mesh rebuild before restoring wave data — use **Splash** with strength `0` to wake the water after a custom load.

---

### Use Case 10 — Transition between two water types

**Scenario:** The player crosses from a river (fast, shallow) into a deep ocean (slow, rolling). Both are the same `Water` object resized as they walk.

```
Event: Player enters "River" region
  Action: Water → Set water property -> Tension, 0.045
  Action: Water → Set water property -> Dampening, 0.03
  Action: Water → Set water property -> Spread, 0.3
  Action: Water → Set performance property -> Spread passes, 5

Event: Player enters "Ocean" region
  Action: Water → Set water property -> Tension, 0.008
  Action: Water → Set water property -> Dampening, 0.015
  Action: Water → Set water property -> Spread, 0.2
  Action: Water → Set performance property -> Spread passes, 9
```

---

### Use Case 11 — Particle splash with colour based on splash strength

**Scenario:** Light touches create white foam; heavy crashes create a larger orange burst.

```
Event: Water → On Physics splash (0)
  Condition: Water.2DWater.ImpactForce > 15
    Action: HeavySplash → Spawn at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
    Action: HeavySplash → Set blend color -> 255, 140, 0  // orange
  Condition: Water.2DWater.ImpactForce <= 15 AND Water.2DWater.ImpactForce > 0
    Action: LightSplash → Spawn at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
    Action: LightSplash → Set blend color -> 255, 255, 255  // white
```

---

### Use Case 12 — Ripple ring effect using SurfaceY

**Scenario:** After a splash, a series of concentric ring sprites should appear at the water surface.

```
Event: Water → On Physics splash (0)
  Action: RippleRing → Create at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
  Action: RippleRing (last created) → Set scale -> 0.1
  Action: RippleRing (last created) → Tween "scale" to -> 3.0 over 0.8s ease out
  Action: RippleRing (last created) → Tween "opacity" to -> 0 over 0.8s ease in
```

---

### Use Case 13 — Debug overlay showing live SurfaceY

**Scenario:** During development, you want to see the live surface height at a probe point.

```
Event: Every tick
  Action: DebugLabel → Set text -> "SurfaceY at 400px: " & Water.2DWater.SurfaceY(400)
  Action: ProbeMarker → Set Y -> Water.2DWater.SurfaceY(400)
  // A small sprite that tracks the surface for visual debugging.
```

---

### Use Case 14 — Resetting the surface instantly

**Scenario:** A level restart should clear any ripples and return the water to flat.

```
Event: Level restart
  Action: Water → Flatten surface -> 100
  Action: Water → Set auto-waves enabled -> false
  // Instant reset to a flat, motionless surface.

Event: Level restart (ambient waves desired)
  Action: Water → Flatten surface -> 100
  Action: Water → Set auto-waves enabled -> true
  // Flattening clears the current disturbance, then auto-waves resume on the next tick.
```

> `Flatten Surface -> 100` is the direct reset action. If auto-waves stay enabled, the surface will start oscillating again on the next tick because the ambient wave target is still active.

### Use Case 14B — Softening a rough surface without fully resetting it

**Scenario:** A cutscene starts and the water should calm down quickly, but not snap completely flat.

```
Event: Cutscene begins
  Action: Water → Flatten surface -> 60
  // Removes most of the current disturbance while preserving some motion.

Event: Dialogue line advances
  Action: Water → Flatten surface -> 30
  // Reapply a partial flatten if you want the pool to keep calming down in steps.
```

> `Flatten Surface` scales both displacement and velocity toward zero based on the percentage you pass. It is a one-shot reduction, not a timed easing action.

---

### Use Case 15 — Physics drop puzzle with a capped splash ceiling

**Scenario:** A puzzle game drops crates, balls, and weights into a pool. Heavy or fast objects look great, but the fastest impacts launch a single column into a tall, thin spike that shoots far above the water — breaking the illusion. **Max Wave Height** puts a ceiling on that overshoot while keeping splashes responsive.

```
// Properties set in the editor:
// Physics splashes: ticked
// Splash strength: 0.06
// Splash radius: 35
// Max wave height: 50   ← no splash can rise above / sink below 50px from rest

Event: Water → On Physics splash (0)
  Action: SplashEffect → Create at -> Water.2DWater.ImpactX, Water.2DWater.SurfaceY(Water.2DWater.ImpactX)
  Action: SplashSound → Play
```

If one special object should still be allowed a big dramatic splash, raise the cap just for that impact and lower it again afterward:

```
Event: Water → On Physics splash (Boulder.UID)
  Action: Water → Set water property -> Max wave height, 140
  Action: System → Wait 0.3 seconds
  Action: Water → Set water property -> Max wave height, 50
  // The boulder gets a tall splash; everything else stays capped.
```

> **Tuning:** drop your heaviest / fastest object, then lower Max Wave Height until the spike stops poking out of the surface. A value near the host object's height is usually a safe ceiling. Because the cap also discards the velocity pushing past it, capped impacts settle faster instead of ringing against the limit.

---

### Use Case 16 — Aquarium that never spills over its rim

**Scenario:** Water sits inside a glass tank. When the player shakes the tank or drops a fish in, the surface should slosh — but it must never rise above the rim of the glass, or the water visibly pokes through the frame. **Max Wave Height** ties the wave ceiling to the gap between the resting surface and the rim.

```
Event: Start of layout
  // TankRim is the top inner edge of the glass; the water's resting surface sits at Water.2DWater.SurfaceY(Water.X).
  Local variable: headroom = Water.2DWater.SurfaceY(Water.X) - TankRim.Y
  Action: Water → Set water property -> Max wave height, max(headroom - 4, 0)
  // Leave a 4px safety margin so a peak never touches the glass.

Event: Player shakes the tank
  Action: Water → Splash -> Water.X, 60, Water.Width * 0.5
  // A strong slosh — but the cap keeps the peak just below the rim.
```

If the tank is resized or the water level changes, recompute the headroom on that change (not every tick):

```
Event: Water level changed
  Local variable: headroom = Water.2DWater.SurfaceY(Water.X) - TankRim.Y
  Action: Water → Set water property -> Max wave height, max(headroom - 4, 0)
```

> Because the cap clamps displacement in *both* directions, the same setting also stops the trough from dipping so far on a hard slosh that it reveals the empty tank floor.

---

### Other game use cases

**Puzzle platformers.** Water bodies as interactive hazards — precise `SurfaceY` queries let the game code know exactly when a character is submerged vs. standing on the surface. Combine Physics splashes with the trigger's `ImpactForce` to scale damage or sound effects by entry velocity.

**Metroidvania / exploration games.** Multiple named water bodies throughout the map, each with different physics parameters. With Physics splashes off, calm pools go to sleep and cost almost nothing. Wake them with a single **Splash** action when the player re-enters the area.

**Tower defence.** A moat that projectiles must cross. Projectiles with the Physics behavior create automatic visual ripples as they overlap the water, adding battlefield atmosphere with zero extra event sheet code.

**Horror / atmospheric games.** Extremely high dampening and very low tension produce thick, slow fluid — perfect for swamps, sewage, or blood pools. Combine with dark colour tints on the Tiled Background and the surface barely moves even after a large force, contributing to a feeling of dread.

**Endless runners.** A water lane that the player jumps over. Auto-waves keep it visually dynamic even between interactions. `SurfaceY` at the player's X coordinate can feed into a "near miss" distance calculation.

**Top-down RPGs / adventure games.** Rivers, lakes, and coastlines that look alive without a physics simulation. Low magnitude auto-waves at a long wavelength create the impression of a real body of water scrolling past the player.

**Party / casual games.** Coin-throwing mechanics where the coin (Physics behavior) creates a distinct splash sound and particle on impact. The **On Physics splash** trigger and `ImpactForce` make it trivial to play the correct "plop" vs. "crash" sound depending on the throw speed.

---

## 15. C3 Debugger

### Opening the debugger

Press **F12** while the project is running in Construct 3 to open the Debugger panel. Find the host object's entry and expand it. The 2DWater sections appear under the object's behavior list.

### Debugger sections

| Section | Contents |
|---|---|
| **2DWater - Water** | Tension, Dampening, Spread |
| **2DWater - Simulation** | Enabled, Mesh columns\*, Mesh rows\*, Is idle\*, Spread passes, Max wave height |
| **2DWater - Auto-waves** | Enabled, Wave length, Period, Magnitude |
| **2DWater - Physics splashes** | Physics splashes\*, Splash strength, Splash radius, Objects with own splash\*, Instances with own splash\*, Physics objects in water\* |
| **2DWater - Performance** | Idle threshold, Simulation step, Max simulation steps per tick, Lightweight waves |

Values marked \* are read-only. The others can be edited while the game runs.

---

## 16. Scripting (C3 Script / JavaScript)

### Accessing the behavior

The behavior name in script is derived from the **object's behavior name in the project** (the name shown in the Behaviors panel), not the addon ID. By default it is `2DWater`. Because only one 2DWater behavior can be attached to any given object, there is always exactly one entry to access.

```js
const water = waterObj.behaviors["2DWater"];
```

If the behavior has been renamed to "River" in the Behaviors panel (e.g. to `"River"`), use that name instead:

```js
const water = waterObj.behaviors.River;
```

### Calling actions from script

```js
// Turn the water on or off
water.enabled = true;

// Splashes: x, strength (positive pushes down), radius
water.ApplyForce(playerInst.x, 40, 30);
water.FlattenSurface(100);

// Change the feel
water.SetWaterProperty("tension", 0.01);
water.SetWaterProperty("dampening", 0.08);
water.SetWaterProperty("spread", 0.15);
water.SetWaterProperty("max_wave_height", 40);   // 0 = no limit

// Auto-waves
water.SetAutoWavesEnabled(true);
water.SetWaveProperty("magnitude", 20);
water.SetWaveProperty("period", 1.5);
water.SetWaveProperty("wave_length", 400);

// Physics splashes
water.SetPhysicsAutoSplashEnabled(true);
water.SetDefaultSplashSetting("force_multiplier", 0.05);
water.SetDefaultSplashSetting("surface_radius", 25);
water.SetObjectSplash(runtime.objects.Rock, "strength", 0.12, "all");
water.SetObjectSplash(runtime.objects.Rock, "radius", 40, "all");
water.ResetObjectSplash(runtime.objects.Rock, "all");
water.SetInstanceSplashSetting(bossRock.uid, "force_multiplier", 0.2);   // one instance

// Performance
water.SetPerformanceProperty("mesh_columns", 32);
water.SetPerformanceProperty("mesh_rows", 2);
water.SetPerformanceProperty("spread_passes", 7);
water.SetPerformanceProperty("idle_threshold", 0.01);
water.SetPerformanceProperty("simulation_step", 1 / 60);
water.SetPerformanceProperty("max_steps_per_tick", 8);
water.SetOffscreenAutoWaveLightweightModeEnabled(true);
```

Three methods keep their original names so existing scripts work: `ApplyForce` is **Splash**, `SetDefaultSplashSetting` is **Set splash property** and `SetOffscreenAutoWaveLightweightModeEnabled` is **Set lightweight waves enabled**. Every method from earlier versions still works too.

### Reading state from script

```js
const surfaceY = water.SurfaceY(playerInst.x);
const slope = water.SurfaceAngle(playerInst.x);   // degrees, 0 = flat
const isEnabled = water.enabled;
const columns = water.MeshColumns();
const maxHeight = water.MaxWaveHeight();          // pixels, 0 = no limit

// Use these inside an OnPhysicsImpact listener
const splashX = water.ImpactX();
const strength = water.ImpactForce();
const uid = water.ImpactUID();
```

### Listening to triggers from script

```js
water.addEventListener("OnPhysicsImpact", (e) => {
  const x     = water.ImpactX();
  const force = water.ImpactForce();
  const uid   = water.ImpactUID();
  console.log(`Impact at x=${x}, force=${force}, uid=${uid}`);
});
```

> The `0` UID-filter parameter in the event sheet is the condition's filter argument, not available as an event property. All `OnPhysicsImpact` script listeners fire for every impact regardless of UID — filter manually if needed.

### Complete example

```js
// Called from a script event each tick for a floating boat object
function updateBoatOnWater(water, boat) {
  const surfY = water.SurfaceY(boat.x);
  boat.y = surfY - boat.height * 0.6;
  boat.angleDegrees = water.SurfaceAngle(boat.x);
}

function setupOcean(runtime) {
  const [waterObj] = runtime.objects.Ocean.getAllInstances();
  const [boat] = runtime.objects.Boat.getAllInstances();
  const [bossRock] = runtime.objects.BossRock.getAllInstances();
  const water = waterObj.behaviors["2DWater"];

  water.enabled = true;  // Make sure water is active
  water.SetAutoWavesEnabled(true);
  water.SetWaveProperty("magnitude", 20);
  water.SetWaveProperty("period", 2.5);
  water.SetWaveProperty("wave_length", 400);
  water.SetPhysicsAutoSplashEnabled(true);
  water.SetDefaultSplashSetting("force_multiplier", 0.05);
  water.SetDefaultSplashSetting("surface_radius", 30);
  water.SetObjectSplash(runtime.objects.Rock, "strength", 0.12, "all");
  water.SetObjectSplash(runtime.objects.Rock, "radius", 42, "all");
  water.SetInstanceSplashSetting(bossRock.uid, "force_multiplier", 0.2);

  water.addEventListener("OnPhysicsImpact", () => {
    const splashX = water.ImpactX();
    spawnSplashEffect(runtime, splashX, water.SurfaceY(splashX));
  });

  updateBoatOnWater(water, boat);
}
```

---

## 17. Tips and Common Mistakes

- **Do not change mesh columns or rows every tick.** This rebuilds the whole mesh, which is slow. Change them once, for example at the start of a layout.

- **`ImpactX`, `ImpactForce`, and `ImpactUID` are only valid inside `On Physics splash`.** Reading them outside the trigger handler returns the values from the most recent impact, which may be stale by many frames.

- **Positive strength pushes down, negative pushes up.** Use a positive strength for something landing in the water, and a negative one for something surfacing. Guides for earlier versions said the opposite, but the action itself has not changed.

- **`Flatten Surface` takes a percentage.** `100` is a full reset, but smaller values reduce momentum too. `50` does not just halve the visible height; it also halves the stored column velocity, so the remaining motion is calmer as well as smaller.

- **Water never sleeps while auto-waves or Physics splashes are on.** Turn both off if you want it to settle completely.

- **Test before using extreme simulation steps.** Smaller steps are more precise but use more CPU.

- **Use lightweight waves only while the water is hidden or far away.** They save CPU, but splashes are ignored.

- **If a splash looks wrong, check for an object setting.** Picked instances win over the object setting, which wins over the default. **Reset object splash** clears both.

- **`Spread` above 0.5 can cause instability.** Values in the range 0.4–0.5 are already aggressive. Values above 0.5 may cause the simulation to produce growing oscillations rather than decaying ones. If you see the water "exploding", reduce Spread first.

- **Physics splashes follow the water object.** If you move or resize the water, objects splash at its new position.

- **For very narrow water objects (< 100px wide), use fewer columns.** 64 columns on a 60px puddle means columns are less than 1px apart, which wastes computation and can produce aliasing artifacts in the wave shape. Drop to 8–16 for narrow objects.

- **The mesh must have at least 2 rows.** Construct's mesh system does not support 1-row meshes. Lower values become 2.

- **Save/load is automatic.** C3's `Save game` and `Load game` system actions trigger `_saveToJson` / `_loadFromJson` on the behavior. All wave state and parameters are preserved. You do not need to manually save or restore any 2DWater state.

---

## 18. Upgrading from Earlier Versions

Your projects keep working. Every action, condition and expression from earlier versions still runs exactly as before. The ones below are now deprecated: they stay in your events, but Construct no longer lists them when you add new ones.

| Deprecated | Use instead |
|---|---|
| Set tension, Set dampening, Set spread, Set max wave height | **Set water property** |
| Set magnitude, Set period, Set wave length | **Set wave property** |
| Set object-type splash setting | **Set object splash** with **All instances** |
| Set instance splash setting | **Set object splash** with **Picked instances** |
| Clear object-type splash setting, Clear instance splash setting | **Reset object splash** |
| Set mesh columns, Set mesh rows, Set spread pass count, Set idle threshold, Set fixed simulation step, Set max simulation steps per tick | **Set performance property** |
| `SurfaceNormal`, `SurfaceNormalAngle` | `SurfaceAngle` (equal to `SurfaceNormalAngle + 90`, but `0` when flat) |
| `AutoWaveEnabled` | **Are auto-waves enabled** condition |
| `MeshRows`, `FixedSimStep`, `MaxSimStepsPerTick`, `ObjectTypeSplashValue`, `InstanceSplashValue` | No replacement. Keep the value in a variable if you need it. |

These were only renamed:

| Before | Now |
|---|---|
| Apply splash force | **Splash** |
| Set default splash setting | **Set splash property** |
| Set physics auto-splash enabled | **Set Physics splashes enabled** |
| Set off-screen auto-wave lightweight mode | **Set lightweight waves enabled** |
| On Physics impact | **On Physics splash** |

Water you add from now on starts with bigger auto-waves (magnitude 20 and wave length 400, previously 2 and 150). Water already in your projects keeps its values.
