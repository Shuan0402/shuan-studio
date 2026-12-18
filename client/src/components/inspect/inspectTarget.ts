/**
 * Inspect Mode targets. Any element marked with `inspectTargetProps(...)` can be clicked in
 * Inspect Mode to ask the chat assistant about it. The data lives in `data-*` attributes, so
 * sections only add props to their own elements and need no extra wiring.
 */

/** What kind of item a target is. Experience kinds match the experience category ids. */
export const INSPECT_KINDS = [
  'profile',
  'education',
  'skill',
  'project',
  'work',
  'research',
  'awards',
  'activities',
] as const;

export type InspectKind = (typeof INSPECT_KINDS)[number];

export interface InspectTarget {
  kind: InspectKind;
  /** Exact name from the site data, so the assistant retrieves the right document. */
  title: string;
  /** Optional context such as a period or subtitle. */
  detail?: string;
}

/** CSS selector matching every inspect target. */
export const INSPECT_SELECTOR = '[data-inspect]';

/** Props that turn an element into an inspect target. */
export function inspectTargetProps({ kind, title, detail }: InspectTarget) {
  return {
    'data-inspect': kind,
    'data-inspect-title': title,
    ...(detail ? { 'data-inspect-detail': detail } : {}),
  };
}

function isInspectKind(value: string | undefined): value is InspectKind {
  return (INSPECT_KINDS as readonly string[]).includes(value ?? '');
}

/** Read the target back from an element marked with `inspectTargetProps`. */
export function readInspectTarget(el: HTMLElement): InspectTarget | null {
  const { inspect, inspectTitle, inspectDetail } = el.dataset;
  if (!isInspectKind(inspect) || !inspectTitle) return null;
  return { kind: inspect, title: inspectTitle, detail: inspectDetail };
}

/** Title plus detail, e.g. "RANsomCheck - 基於深度學習的勒索病毒偵測平台" or "QNAP ... (2025.01 - 2025.06)". */
export function describeInspectTarget({ kind, title, detail }: InspectTarget): string {
  if (!detail) return title;
  return kind === 'project' ? `${title} - ${detail}` : `${title} (${detail})`;
}
