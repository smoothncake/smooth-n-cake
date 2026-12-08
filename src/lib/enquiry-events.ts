/** Tiny cross-component channel: occasion cards preselect the enquiry form. */
export const OCCASION_EVENT = "snc:select-occasion";

export function selectOccasion(occasion: string) {
  window.dispatchEvent(
    new CustomEvent<string>(OCCASION_EVENT, { detail: occasion }),
  );
}
