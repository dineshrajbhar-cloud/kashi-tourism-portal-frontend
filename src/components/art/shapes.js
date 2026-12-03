/** Curvilinear temple spire (shikhara) with its base centred on (cx, baseY). */
export function spirePath(cx, baseY, width, height) {
  const half = width / 2
  const tipY = baseY - height
  return [
    `M ${cx - half} ${baseY}`,
    `C ${cx - half * 1.08} ${baseY - height * 0.35}, ${cx - half * 0.55} ${baseY - height * 0.72}, ${cx} ${tipY}`,
    `C ${cx + half * 0.55} ${baseY - height * 0.72}, ${cx + half * 1.08} ${baseY - height * 0.35}, ${cx + half} ${baseY}`,
    'Z',
  ].join(' ')
}

/** Small dome (chhatri roof) sitting on a base line. */
export function domePath(cx, baseY, width, height) {
  const half = width / 2
  return `M ${cx - half} ${baseY} C ${cx - half} ${baseY - height * 1.25}, ${cx + half} ${baseY - height * 1.25}, ${cx + half} ${baseY} Z`
}

/** Boat hull as a shallow crescent centred on the origin. */
export const BOAT_PATH = 'M -34 0 Q 0 16 34 0 L 26 -7 L -26 -7 Z'
