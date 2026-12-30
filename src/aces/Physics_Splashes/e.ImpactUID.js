export const config = {
  returnType: "number",
  description: "UID of the object that entered the water. Use in On Physics splash.",
  params: [],
};

export const expose = true;

export default function () {
  return this._impactUID;
}
