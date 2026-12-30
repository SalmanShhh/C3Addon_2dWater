export const config = {
  returnType: "number",
  description: "How strong the splash was. Use in On Physics splash.",
  params: [],
};

export const expose = true;

export default function () {
  return this._impactForce;
}
