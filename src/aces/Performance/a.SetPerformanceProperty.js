export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set performance property",
  displayText: "Set [i]{0}[/i] to [i]{1}[/i]",
  description: "Change an advanced setting to save CPU: mesh columns, mesh rows, spread passes, idle threshold, simulation step or max steps per tick.",
  params: [
    {
      id: "property",
      name: "Property",
      desc: "Mesh columns: surface detail. Spread passes: how far ripples reach (1 to 16). Idle threshold: speed at which the water sleeps. Simulation step: in seconds.",
      type: "combo",
      initialValue: "mesh_columns",
      items: [
        { mesh_columns: "Mesh columns" },
        { mesh_rows: "Mesh rows" },
        { spread_passes: "Spread passes" },
        { idle_threshold: "Idle threshold" },
        { simulation_step: "Simulation step" },
        { max_steps_per_tick: "Max simulation steps per tick" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "The new value. Avoid changing mesh columns or rows every tick.",
      type: "number",
      initialValue: "64",
    },
  ],
};

export const expose = true;

export default function (property, value) {
  this._setPerformanceProperty(property, value);
}
