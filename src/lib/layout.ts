// Where everything sits. Numbers are pixels in the 1512 x 982 Figma frames,
// measured from the center of the frame to the center of the item.
// Rotations are in degrees. CSS scales them all to fit the window.

export interface Spot {
  x: number;
  y: number;
  r: number;
  size: number;
}

export interface StackLayout {
  home: { x: number; y: number; r: number };
  // Which corner the stack waits in while another one is open.
  corner: { side: -1 | 1; edge: -1 | 1; x: number; y: number; r: number };
  // The stack's name in that corner, measured from the corner itself.
  label: { x: number; y: number };
  spread: [Spot, Spot, Spot, Spot];
}

export const layouts: Record<string, StackLayout> = {
  product: {
    home: { x: 255.4, y: -175.2, r: 3.61 },
    corner: { side: 1, edge: -1, x: 10, y: -14, r: 12.23 },
    label: { x: -112, y: 142 },
    spread: [
      { x: -266, y: -223, r: -9.3, size: 200 },
      { x: 271, y: -304, r: 12.23, size: 247 },
      { x: -266, y: 214, r: -9.3, size: 247 },
      { x: 271, y: 148, r: 12.23, size: 247 },
    ],
  },
  pottery: {
    home: { x: 183.9, y: 225.1, r: -4.08 },
    corner: { side: -1, edge: 1, x: 0, y: 47, r: -9.3 },
    label: { x: 114, y: -128 },
    spread: [
      { x: -290, y: -214, r: -11, size: 250 },
      { x: 284, y: -236, r: 7, size: 262 },
      { x: -304, y: 196, r: 8, size: 240 },
      { x: 280, y: 204, r: -6, size: 256 },
    ],
  },
  spoons: {
    home: { x: -286.1, y: -205, r: -1.76 },
    corner: { side: -1, edge: -1, x: -31, y: -14, r: -9.3 },
    label: { x: 111, y: 142 },
    spread: [
      { x: -300, y: -196, r: 6, size: 230 },
      { x: 276, y: -250, r: -8, size: 256 },
      { x: -276, y: 210, r: -5, size: 260 },
      { x: 312, y: 170, r: 9, size: 236 },
    ],
  },
  about: {
    home: { x: -391.5, y: 203, r: 6.12 },
    corner: { side: 1, edge: 1, x: 0, y: 34, r: 12.23 },
    label: { x: -126, y: -140 },
    spread: [
      { x: -284, y: -224, r: 7, size: 256 },
      { x: 290, y: -204, r: -10, size: 236 },
      { x: -310, y: 190, r: -6, size: 248 },
      { x: 280, y: 206, r: 9, size: 250 },
    ],
  },
};

// How each card in a pile sits relative to the front one.
// The fourth hides exactly behind the third, as only three show in Figma.
const pile = [
  { x: 0, y: 0, r: 0 },
  { x: 13.2, y: 13.4, r: -5.47 },
  { x: -15, y: 23.9, r: 1.51 },
  { x: -15, y: 23.9, r: 1.51 },
];

// The photos: two square prints, so the last two hide behind the second.
const photos = [
  { x: 0, y: 0, r: 0 },
  { x: 0, y: 0, r: -6.12 },
  { x: 0, y: 0, r: -6.12 },
  { x: 0, y: 0, r: -6.12 },
];

// The pile offset, turned to match its stack's own rotation.
export function pileOffset(stack: string, index: number, rotation: number) {
  const { x, y, r } = (stack === 'about' ? photos : pile)[index];
  const a = (rotation * Math.PI) / 180;
  return {
    x: +(x * Math.cos(a) - y * Math.sin(a)).toFixed(2),
    y: +(x * Math.sin(a) + y * Math.cos(a)).toFixed(2),
    r,
  };
}

export const maxCards = pile.length;
