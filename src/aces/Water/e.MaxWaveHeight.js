export const config = {
  returnType: "number",
  description: "The current max wave height, in pixels. 0 means no limit.",
  params: [],
};

export const expose = true;

export default function () {
  return this._maxWaveHeight;
}
