export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: true,
  listName: "On Physics splash",
  displayText: "On Physics splash (object UID: [i]{0}[/i])",
  description: "Triggered when an object with the Physics behavior enters the water. To pick that object, add its Pick by unique ID condition using ImpactUID.",
  params: [
    {
      id: "instanceUID",
      name: "Object UID",
      desc: "UID of the only object to trigger for, or 0 for any object.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = false;

export default function (instanceUID) {
  // Filter: 0 = any, otherwise match UID
  return instanceUID === 0 || instanceUID === this._impactUID;
}
