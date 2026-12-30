<img src="./src/icon.svg" width="100" /><br>
# 2DWater
<i>Interactive 2D water for Sprites and Tiled Backgrounds with ripples, auto-waves, Physics splashes, and expressions to float objects on the surface.</i> <br>
### Version 1.2.0.0

[<img src="https://placehold.co/200x50/4493f8/FFF?text=Download&font=montserrat" width="200"/>](https://github.com/SalmanShhh/2dwater/releases/download/salmanshh_2dwater-1.2.0.0.c3addon/salmanshh_2dwater-1.2.0.0.c3addon)
<br>
<sub> [See all releases](https://github.com/SalmanShhh/2dwater/releases) </sub> <br>

#### What's New in 1.2.0.0
- **Added:** - Set object splash: give any object or family its own splash
- **Added:** - SurfaceAngle expression to tilt floating objects
- **Added:** - New example project with 8 short lessons
- **Changed:** - Simpler actions: 24 down to 12, with dropdowns
- **Changed:** - Clearer names, e.g. Apply splash force is now Splash
- **Changed:** - New water starts with bigger auto-waves
- **Changed:** - Existing projects keep working: old actions still run but are hidden from the list
- **Fixed:** - Guide now has the correct splash direction

<sub>[View full changelog](#changelog)</sub>

---
<b><u>Author:</u></b> SalmanShh <br>
<sub>Made using [CAW](https://marketplace.visualstudio.com/items?itemName=skymen.caw) </sub><br>

## Table of Contents
- [Usage](#usage)
- [Examples Files](#examples-files)
- [Properties](#properties)
- [Actions](#actions)
- [Conditions](#conditions)
- [Expressions](#expressions)
---
## Usage
To build the addon, run the following commands:

```
npm i
npm run build
```

To run the dev server, run

```
npm i
npm run dev
```

## Examples Files
| Images | Description | Download |
| --- | --- | --- |
| <img src="./examples/2D Water Example.png" width="100" /> | 2D Water Example | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/2dwater/raw/refs/heads/main/examples/2D%20Water%20Example.c3p) |
| <img src="./examples/2D Water Feature Tour 1 Splash.png" width="100" /><img src="./examples/2D Water Feature Tour 2 Auto-waves.png" width="100" /><img src="./examples/2D Water Feature Tour 3 Floating.png" width="100" /><img src="./examples/2D Water Feature Tour 4 Physics splashes.png" width="100" /><img src="./examples/2D Water Feature Tour 5 Splash per object.png" width="100" /><img src="./examples/2D Water Feature Tour 6 Water feel.png" width="100" /><img src="./examples/2D Water Feature Tour 7 Physics floating.png" width="100" /><img src="./examples/2D Water Feature Tour 8 Performance.png" width="100" /> | 2D Water Feature Tour | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/2dwater/raw/refs/heads/main/examples/2D%20Water%20Feature%20Tour.c3p) |

---
## Properties
| Property Name | Description | Type |
| --- | --- | --- |
| Enabled | Turn the water on or off. While off, the surface freezes and uses almost no CPU. | check |
| Tension | How springy the surface is. Low is slow and heavy, high is fast and tight. Usually 0.005 to 0.1. | float |
| Dampening | How quickly the water calms down. Low keeps moving for longer, high is thick like honey or lava. Usually 0.005 to 0.1. | float |
| Spread | How fast ripples travel sideways, from 0 to 0.5. | float |
| Max wave height | The furthest the surface can move up or down, in pixels. Stops big splashes from spiking. 0 means no limit. With auto-waves on, use at least their magnitude. | float |
| Auto-waves | Make waves roll across the surface all the time, without any events. | check |
| Wave magnitude | Height of the waves, in pixels. Spread flattens waves, so if they look too low, raise this or lower Spread. | integer |
| Wave period | Time for one wave to pass, in seconds. Lower is faster, 0 freezes the waves. | float |
| Wave length | Distance from one wave to the next, in pixels. Longer waves also look higher. | integer |
| Physics splashes | Splash automatically when an object with the Physics behavior enters the water. To leave an object out, set its splash strength to 0 with the Set object splash action. | check |
| Splash strength | How hard Physics objects splash. The falling speed is multiplied by this. | float |
| Splash radius | How far each splash reaches to either side, in pixels. | integer |
| Mesh columns | Surface detail. More columns are smoother but use more CPU. Fewer columns also flatten waves and carry ripples further. At least 2. | integer |
| Mesh rows | Vertical mesh detail. Only the top row moves, so 2 is enough for most projects. | integer |
| Spread passes | How many times ripples spread each step, from 1 to 16. Lower uses less CPU, good for background water. | integer |
| Idle threshold | Water moving slower than this goes to sleep to save CPU. 0 means it never sleeps. Not used while auto-waves or Physics splashes are on. | float |


---
## Actions
| Action | Description | Params
| --- | --- | --- |
| Set auto-waves enabled | Turn the continuous rolling waves on or off. | Enabled             *(boolean)* <br> |
| Set wave property | Change the size and speed of the auto-waves: magnitude, period or wave length. | Property             *(combo)* <br>Value             *(number)* <br> |
| Clear instance splash setting | Deprecated, use Reset object splash instead. Removes the per-instance override for the chosen setting, falling back to the object-type override or water default. Only relevant if the instance has the Physics behavior attached. | UID             *(number)* <br>Setting             *(combo)* <br> |
| Clear object-type splash setting | Deprecated, use Reset object splash instead. Removes the object-type override for the chosen setting, reverting to the water default. Only relevant for objects that have the Physics behavior attached. | Object type             *(object)* <br>Setting             *(combo)* <br> |
| Set dampening | Deprecated, use Set water property instead. Sets the energy decay rate at runtime. | Dampening             *(number)* <br> |
| Set fixed simulation step | Deprecated, use Set performance property instead. Sets the fixed simulation step in seconds. Clamped to [1/240FPS, 1/15FPS]. | Seconds             *(number)* <br> |
| Set idle threshold | Deprecated, use Set performance property instead. Sets the idle detection speed threshold at runtime. 0 disables idle detection. | Threshold             *(number)* <br> |
| Set instance splash setting | Deprecated, use Set object splash instead. Overrides a splash setting for a single instance by UID. Only affects the instance if it has the Physics behavior attached. Takes priority over any object-type or water default. | UID             *(number)* <br>Setting             *(combo)* <br>Value             *(number)* <br> |
| Set magnitude | Deprecated, use Set wave property instead. Sets the auto-wave amplitude in pixels. | Magnitude             *(number)* <br> |
| Set max simulation steps per tick | Deprecated, use Set performance property instead. Sets the maximum fixed simulation steps processed per tick. Clamped to [1, 20]. Higher values recover from hitches better but can increase per-frame cost. | Steps             *(number)* <br> |
| Set max wave height | Deprecated, use Set water property instead. Caps how far the surface may displace from rest, in pixels, in either direction. Prevents extreme spikes from large splash forces. Set to 0 to disable the cap. | Max wave height             *(number)* <br> |
| Set mesh columns | Deprecated, use Set performance property instead. Changes the number of simulation columns at runtime. Wave state is resampled. Do not call every tick. | Columns             *(number)* <br> |
| Set mesh rows | Deprecated, use Set performance property instead. Changes the number of mesh rows at runtime. Column simulation state is preserved. Do not call every tick. | Rows             *(number)* <br> |
| Set object-type splash setting | Deprecated, use Set object splash instead. Overrides a splash setting for all instances of the chosen object type. Only affects objects that have the Physics behavior attached. Takes priority over the water default but can be overridden per UID. | Object type             *(object)* <br>Setting             *(combo)* <br>Value             *(number)* <br> |
| Set period | Deprecated, use Set wave property instead. Sets the auto-wave cycle duration in seconds. 0 freezes phase accumulation. | Period             *(number)* <br> |
| Set spread | Deprecated, use Set water property instead. Sets the lateral propagation rate at runtime. | Spread             *(number)* <br> |
| Set spread pass count | Deprecated, use Set performance property instead. Sets the number of spread pass iterations per tick. Clamped to [1, 16]. | Count             *(number)* <br> |
| Set tension | Deprecated, use Set water property instead. Sets the spring constant at runtime. | Tension             *(number)* <br> |
| Set wave length | Deprecated, use Set wave property instead. Sets the spatial wavelength of auto-waves in pixels. | Wave Length             *(number)* <br> |
| Set lightweight waves enabled | Save CPU by drawing only the auto-waves and ignoring splashes. Good for off-screen or background water. | Enabled             *(boolean)* <br> |
| Set performance property | Change an advanced setting to save CPU: mesh columns, mesh rows, spread passes, idle threshold, simulation step or max steps per tick. | Property             *(combo)* <br>Value             *(number)* <br> |
| Reset object splash | Remove an object's own splash strength and radius, so it uses the default splash again. | Object             *(object)* <br>Apply to             *(combo)* <br> |
| Set splash property | Change the strength or radius of automatic Physics splashes, for every object without its own setting. | Property             *(combo)* <br>Value             *(number)* <br> |
| Set object splash | Give an object its own splash strength or radius, so rocks can splash more than leaves. | Object             *(object)* <br>Property             *(combo)* <br>Value             *(number)* <br>Apply to             *(combo)* <br> |
| Set Physics splashes enabled | Turn automatic splashes on or off. While on, any object with the Physics behavior splashes when it enters the water. | Enabled             *(boolean)* <br> |
| Splash | Make a splash anywhere along the surface. Works with any object, no Physics needed. | X             *(number)* <br>Strength             *(number)* <br>Radius             *(number)* <br> |
| Flatten surface | Instantly calm the water. 100 makes it completely flat, 50 halves the waves. | Percentage             *(number)* <br> |
| Set enabled | Turn the water on or off. While off, the surface freezes and uses no CPU. | Enabled             *(boolean)* <br> |
| Set water property | Change how the water feels: tension, dampening, spread or max wave height. | Property             *(combo)* <br>Value             *(number)* <br> |


---
## Conditions
| Condition | Description | Params
| --- | --- | --- |
| Are auto-waves enabled | True if the continuous rolling waves are turned on. |  |
| Is idle | True if the water has settled and is not using any CPU. It never settles while auto-waves or Physics splashes are enabled. |  |
| Are Physics splashes enabled | True if automatic Physics splashes are turned on. |  |
| On Physics splash | Triggered when an object with the Physics behavior enters the water. To pick that object, add its Pick by unique ID condition using ImpactUID. | Object UID *(number)* <br> |
| Is enabled | True if the water is turned on. |  |


---
## Expressions
| Expression | Description | Return Type | Params
| --- | --- | --- | --- |
| AutoWaveEnabled | Deprecated, use the Are auto-waves enabled condition instead. 1 if auto-waves are currently enabled, 0 if disabled. | number |  | 
| FixedSimStep | Deprecated. Current fixed simulation step in seconds. | number |  | 
| InstanceSplashValue | Deprecated. Returns the effective splash setting value for the given UID, resolving UID override first, then object-type override, then water default. Does not require the Physics behavior to query. | number | UID *(number)* <br>Setting *(string)* <br> | 
| MaxSimStepsPerTick | Deprecated. Current max fixed simulation steps processed per tick. | number |  | 
| MeshRows | Deprecated. Current number of mesh rows. | number |  | 
| ObjectTypeSplashValue | Deprecated. Returns the effective splash setting value for the given object type (or its name), applying the object-type override if set, then falling back to the water default. Does not require the Physics behavior to query. | number | Object type *(any)* <br>Setting *(string)* <br> | 
| SurfaceNormal | Deprecated, use SurfaceAngle(x) - 90 instead (in degrees). Upward surface normal angle in radians for the water surface at world X position x. | number | X *(number)* <br> | 
| SurfaceNormalAngle | Deprecated, use SurfaceAngle(x) - 90 instead. Upward surface normal angle in degrees from 0 to 360 for the water surface at world X position x. | number | X *(number)* <br> | 
| MeshColumns | The current number of mesh columns. | number |  | 
| ImpactForce | How strong the splash was. Use in On Physics splash. | number |  | 
| ImpactUID | UID of the object that entered the water. Use in On Physics splash. | number |  | 
| ImpactX | X position of the splash. Use in On Physics splash. | number |  | 
| MaxWaveHeight | The current max wave height, in pixels. 0 means no limit. | number |  | 
| SurfaceAngle | Slope of the water surface at an X position, in degrees. 0 is flat. Use it with Set angle to tilt floating objects. | number | X *(number)* <br> | 
| SurfaceY | Y position of the water surface at an X position. Use it to float objects or check if something is underwater. | number | X *(number)* <br> | 


---
## Changelog

**1.2.0.0**
- **Added:** - Set object splash: give any object or family its own splash
- **Added:** - SurfaceAngle expression to tilt floating objects
- **Added:** - New example project with 8 short lessons
- **Changed:** - Simpler actions: 24 down to 12, with dropdowns
- **Changed:** - Clearer names, e.g. Apply splash force is now Splash
- **Changed:** - New water starts with bigger auto-waves
- **Changed:** - Existing projects keep working: old actions still run but are hidden from the list
- **Fixed:** - Guide now has the correct splash direction

**1.1.3.0**
- **Added:** - Added "Max Wave Height" cap

**1.1.2.0**
- **Fixed:** - Restart crash bug around the Physics velocity read

**1.1.1.0**
- **Added:** - Added Enabled property to Properties
- **Added:** - Added ACE for Toggling whether Behaviour is enabled. (pauses if disabled)
- **Added:** - can also be toggled in the Debugger.

**1.1.0.0**
- **Added:** - Added ACEs for off-screen auto-wave lightweight mode (toggle) with debugger support.
- **Fixed:** - made sure the water simulation is framerate independent.

**1.0.1.0**
- **Fixed:** - made sure only 1 instance of the behaviour is allowed on an object.

**1.0.0.0**
- **Added:** initial release candidate
- **Fixed:** - add icon

**0.3.0.0**

**0.2.1.0**

**0.2.0.0**
- **Added:** - Add Bouyancy System

**0.1.1.0**

**0.1.0.0**
- **Added:** initial test build

**0.0.0.0**
- **Added:** Initial release.
