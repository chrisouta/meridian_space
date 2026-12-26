// Where every tree and plant of the Space museum stands: [x, y, z, turn, size]. greenery.js plants them, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function planting() { const r = rnd(9), oak = [], oak2 = []; for (const s of [-1, 1]) for (const [x, z, k] of [[14.5, 77, .9], [21.5, 72.5, 1.02], [33.5, 44, 1.15], [41, 51, 1.25], [34.5, 59, 1.1], [47, 63, 1.3], [36, 73, 1.18], [50, 78, 1.2], [55, 47, 1.2], [51, 28, 1.1]]) (r() > .5 ? oak : oak2).push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  return [['oak', 'P', oak], ['oak2', 'P', oak2], ['cedar', 'P', [[57, -1.6, 36, 1, 1.0], [-57, -1.6, 36, 2, 1.05]]], ['pachira', 'R', POTS.map(([x, z], i) => [x, .72, z, i * 1.7, 1.25])]]; }
export const POTS = [[-3.6, 10.9], [3.6, 10.9], [-11.6, -34.6], [11.6, -34.6]];
// how thick a trunk is where people walk, for size 1
export const TRUNK = { oak: .24, oak2: .24, cedar: .35 };
