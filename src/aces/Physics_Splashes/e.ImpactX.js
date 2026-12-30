export const config = {
  returnType: "number",
  description: "X position of the splash. Use in On Physics splash.",
  params: [],
};

export const expose = true;

export default function () {
  return this._impactX;
}
