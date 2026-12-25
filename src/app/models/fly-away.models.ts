/** The lists on the Fly Away page, in tab order. */
export const FLY_AWAY_KINDS = ['application', 'scholarship', 'professor', 'migration'] as const;

/** One of the lists. */
export type FlyAwayKind = (typeof FLY_AWAY_KINDS)[number];

/** Every status an entry can have, in the order the form lists them. */
export const FLY_AWAY_STATUSES = ['researching', 'preparing', 'submitted', 'accepted', 'rejected'] as const;

/** Progress of an entry. */
export type FlyAwayStatus = (typeof FLY_AWAY_STATUSES)[number];

/** One document or task to finish before applying. */
export interface FlyAwayChecklistItem {
  label: string;
  done:  boolean;
}

/** Menu of an entry's research: groups, each with its sub-pages. */
export const FLY_AWAY_GROUPS = [
  { name: 'eligibility', sections: ['routes', 'points', 'calculate', 'estimate', 'relatives'] },
  { name: 'process', sections: ['steps', 'rounds', 'changes'] },
  { name: 'program',  sections: ['study', 'courses', 'apply', 'timeline'] },
  { name: 'money',    sections: ['costs', 'funding'] },
  { name: 'contacts', sections: ['professors', 'emails'] },
  { name: 'moving',   sections: ['visa', 'living'] },
  { name: 'work',     sections: ['jobs', 'careers'] }
] as const;

/** One sub-page of an entry's research. */
export type FlyAwaySection = (typeof FLY_AWAY_GROUPS)[number]['sections'][number];

/** A menu group and the sub-pages in it that have content. */
export interface FlyAwayGroup {
  name:     (typeof FLY_AWAY_GROUPS)[number]['name'];
  sections: Array<FlyAwaySection>;
}

/** A draft email, ready to copy. */
export interface FlyAwayMail {
  to:      string | null;
  subject: string | null;
  body:    string;
}

/** One researched fact, such as a course, a fee or a professor, with its source. */
export interface FlyAwayInfo {
  section: FlyAwaySection;
  title:   string;
  text:    string | null;
  link:    string | null;
  mail:    FlyAwayMail | null;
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
  /** Built-in or imported research. The form keeps it but does not edit it. */
  info:         Array<FlyAwayInfo>;
}

/** A saved application, scholarship, professor or migration option. Timestamps are ISO strings. */
export interface FlyAwayItem extends FlyAwayDraft {
  id:        string;
  name:      string;
  createdAt: string;
  updatedAt: string;
}
