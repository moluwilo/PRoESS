// Fixed preview measurements in mm. These describe the sample, not a saved document.
export const page = { name: "A4", x: 0, y: 0, width: 210, height: 297 } as const;

export const sampleLayers = [
  { name: "Overprint", x: 10, y: 9, width: 188, height: 54 },
  { name: "Rings", x: 12.5, y: 73.5, width: 185, height: 179 },
  { name: "Colophon", x: 12, y: 262, width: 186, height: 22 },
] as const;

export type PreviewLayer = typeof page | (typeof sampleLayers)[number];
export type Tool = "Select" | "Hand" | "Zoom";
