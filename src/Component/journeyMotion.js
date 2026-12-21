// Position is an absolute function of scroll. Only the joints have inertia.
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => value * value * (3 - 2 * value);

export function journeyAt(progress, count, reduced = false) {
  const stop = Math.min(count - 1, Math.floor(progress));
  const fraction = progress - stop;
  const last = stop === count - 1;
  const travel = last ? 0 : smooth(clamp((fraction - .34) / .66));
  const active = stop + Number(travel >= .5);
  const position = reduced ? active : stop + travel;
  // The linear part gives immediate motion and equal velocities on both sides
  // of a station. The eased part covers the remaining distance between rooms.
  const offset = reduced ? 0 : fraction - travel;
  const x = position * 8 - 1.28 + 1.52 * offset;
  const focus = position * 8 + .48 * offset;
  const z = 1.84 + .46 * Math.sin(x * Math.PI / 4) + (reduced ? 0 : .42 * Math.sin(Math.PI * travel) ** 2);
  return { stop, fraction, active, position, x, focus, z, travel };
}

export function walkFrame(state, distance, elapsed) {
  const dt = Math.max(.001, Math.min(.1, elapsed));
  const speed = distance / dt;
  const moving = Math.min(1, Math.abs(speed) / 2.5);
  const blend = 1 - Math.exp(-dt * 13);
  const stride = state.stride + (moving - state.stride) * blend;
  const turn = state.turn + (Math.sign(speed) * moving - state.turn) * blend;
  // Cap the gait frequency during large wheel events and scrollbar jumps.
  const phase = state.phase + Math.sign(distance) * Math.min(Math.abs(distance) * 4, dt * 13);
  return { stride, turn, phase };
}
