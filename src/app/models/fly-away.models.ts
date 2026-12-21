/** The two lists on the Fly Away page. */
export type FlyAwayKind = 'application' | 'scholarship';

/** Every status an entry can have, in the order the form lists them. */
export const FLY_AWAY_STATUSES = ['researching', 'preparing', 'submitted', 'accepted', 'rejected'] as const;

/** Progress of an application or scholarship. */
export type FlyAwayStatus = (typeof FLY_AWAY_STATUSES)[number];

/** One document or task to finish before applying. */
export interface FlyAwayChecklistItem {
  label: string;
  done:  boolean;
}

/** The fields of an entry that the form edits. Dates are `YYYY-MM-DD`. */
export interface FlyAwayDraft {
  kind:         FlyAwayKind;
  name:         string | null;
  organisation: string | null;
  country:      string | null;
  intake:       string | null;
  opensOn:      string | null;
  deadline:     string | null;
  amount:       string | null;
  link:         string | null;
  status:       FlyAwayStatus;
  checklist:    Array<FlyAwayChecklistItem>;
  notes:        string | null;
}

/** A saved university application or scholarship. Timestamps are ISO strings. */
export interface FlyAwayItem extends FlyAwayDraft {
  id:        string;
  name:      string;
  createdAt: string;
  updatedAt: string;
}
