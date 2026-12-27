const paths = {
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6",
  assets: "M3 4h7v7H3z M3 14h7v7H3z M13 14h7v7h-7z M17 2l5 5-5 5-5-5z",
  left: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2 M9 3v18",
  right: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2 M15 3v18",
  theme: "M14 2a10 10 0 0 0 8 12 10 10 0 1 1-8-12Z M19 3v4m-2-2h4",
  check: "m4 12 5 5L20 6",
  down: "m6 9 6 6 6-6",
  expand: "m7 9 5-5 5 5M7 15l5 5 5-5",
  collapse: "m7 4 5 5 5-5M7 20l5-5 5 5",
  fit: "M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4",
  frame: "M7 3v18M17 3v18M3 7h18M3 17h18",
  shape: "M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3Z",
  pen: "M3 3l4 14 7 2 5-5-2-7z M3 3l7 7 M10 10a2 2 0 1 0 2.83 2.83A2 2 0 1 0 10 10 M13 20l2 2 7-7-2-2z",
  type: "M4 7V4h16v3M12 4v16m-4 0h8",
  rings: "M15 9A6 6 0 1 1 3 9a6 6 0 1 1 12 0M21 15a6 6 0 1 1-12 0 6 6 0 1 1 12 0",
  Select: "M4 3l3.5 18 4.6-7.4L21 12z",
  Hand: "M6 13V6a1.8 1.8 0 0 1 3.6 0v5-7.5a1.8 1.8 0 0 1 3.6 0V11 5a1.8 1.8 0 0 1 3.6 0v7-4a1.8 1.8 0 0 1 3.6 0v6a8 8 0 0 1-8 8c-3.2 0-5-1.7-6.6-4L2 12.8c-1.3-2 1.1-3.6 2.5-2.2L6 13Z",
  Zoom: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "Select" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
