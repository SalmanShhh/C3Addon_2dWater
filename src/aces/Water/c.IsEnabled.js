export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is enabled",
  displayText: "Is enabled",
  description: "True if the water is turned on.",
  params: [],
};

export const expose = false;

export default function () {
  return this._enabled;
}
