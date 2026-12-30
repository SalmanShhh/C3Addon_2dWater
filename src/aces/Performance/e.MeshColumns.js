export const config = {
  returnType: "number",
  description: "The current number of mesh columns.",
  params: [],
};

export const expose = true;

export default function () {
  return this._meshColumns;
}
