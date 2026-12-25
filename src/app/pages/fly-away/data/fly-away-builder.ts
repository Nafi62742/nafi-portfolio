import { FlyAwayInfo, FlyAwayItem, FlyAwaySection } from '@models/fly-away.models';

/** The researched fields of a built-in entry, and the first lines of its checklist. */
type BuiltInEntry = Pick<
  FlyAwayItem,
  'id' | 'kind' | 'name' | 'organisation' | 'country' | 'intake' | 'opensOn' | 'deadline' | 'amount' | 'link' | 'info' | 'updatedAt'
> & { documents: Array<string> };

/**
 * Builds one researched fact.
 *
 * @param section - Sub-page it belongs to
 * @param title - Short heading
 * @param text - The fact
 * @param link - Page it comes from, or null
 * @returns The fact
 */
export function fact(section: FlyAwaySection, title: string, text: string, link: string | null = null): FlyAwayInfo {
  return { section, title, text, link, mail: null };
}

/**
 * Builds an email template with blanks to fill in. It never has an address.
 *
 * @param title - Short heading
 * @param text - When to use it
 * @param subject - Subject line
 * @param body - Text with the blanks in square brackets
 * @returns The template
 */
export function template(title: string, text: string, subject: string, body: string): FlyAwayInfo {
  return { section: 'emails', title, text, link: null, mail: { to: null, subject, body } };
}

/**
 * Builds a full entry with nothing started yet.
 *
 * @param fields - The researched fields
 * @returns The entry
 */
export function entry({ documents, ...fields }: BuiltInEntry): FlyAwayItem {
  return {
    ...fields,
    status: 'researching',
    checklist: documents.map((label: string) => ({ label, done: false })),
    notes: null,
    createdAt: fields.updatedAt
  };
}
