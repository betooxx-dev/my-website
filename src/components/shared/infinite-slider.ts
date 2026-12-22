const DRAG_THRESHOLD_PX = 6;

export function hasDragged(startX: number, currentX: number) {
  return Math.abs(currentX - startX) > DRAG_THRESHOLD_PX;
}

/** Animation time after moving the track `deltaPx` to the left, wrapped to one loop. */
export function seekLoop({
  time,
  deltaPx,
  loopWidth,
  duration,
}: {
  time: number;
  deltaPx: number;
  loopWidth: number;
  duration: number;
}) {
  if (loopWidth <= 0 || duration <= 0) {
    return time;
  }
  const next = (time + (deltaPx / loopWidth) * duration) % duration;
  return next < 0 ? next + duration : next;
}
