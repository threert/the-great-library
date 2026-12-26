// How finely the spines can be printed in the memory there is.
/** The finest that is offered, in pixels for a metre of spine. */
export const FINEST = 2048;
/** What the native version takes at 1080p without the spines, once one has walked about: the hall, the rays, the frame, the program. */
export const REST = 5 * 2 ** 30;
/** Not taken, though it is there: other programs want some while the library is open. */
const SPARE = 0.5 * 2 ** 30;
/** What the program takes in all where nobody says how much memory there is. */
export const MODEST = 6 * 2 ** 30;
/** The bytes for the spines when `left` are left on the computer, of which the program, now at `held`, needs more. */
export const room = (left: number, held: number) => left - Math.max(0, REST - held) - SPARE;
/** Colour and relief of 4096 x 4096 texels at a byte each, with their smaller sizes. */
const LAYER = (2 * 4096 ** 2 * 4) / 3;

/** What all spines take, nearly: they fill a surface, and the finer they are the less is lost along their edges. */
export const takes = (ppm: number) => LAYER * (14.2 * (ppm / 512) ** 2 + 3.9 * (ppm / 512));
/** The most pixels for a metre of spine with which all spines take no more than `bytes`. */
export function density(bytes: number) {
  let ppm = FINEST;
  while (ppm > 256 && takes(ppm) > bytes) ppm -= 64;
  return ppm;
}
