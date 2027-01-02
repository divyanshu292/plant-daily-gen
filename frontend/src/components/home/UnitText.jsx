/** Each unit's text colour on Home, the same as its line on the load curve. */
export const UNIT_TEXT = { 1: 'text-unit-1', 2: 'text-unit-2' };

/** Plain text with every "Unit 1" and "Unit 2" in that unit's colour. */
export function UnitText({ children }) {
  return String(children ?? '')
    .split(/(\bUnit [12]\b)/)
    .map((part, i) => (i % 2 ? <span key={i} className={UNIT_TEXT[part.slice(-1)]}>{part}</span> : part));
}
