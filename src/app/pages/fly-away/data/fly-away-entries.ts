import { FlyAwayItem } from '@models/fly-away.models';
import { FLY_AWAY_MIGRATION } from '@pages/fly-away/data/fly-away-migration';
import { FLY_AWAY_PROFESSORS } from '@pages/fly-away/data/fly-away-professors';
import { FLY_AWAY_SCHOLARSHIPS } from '@pages/fly-away/data/fly-away-scholarships';
import { FLY_AWAY_UNIVERSITIES } from '@pages/fly-away/data/fly-away-universities';

/**
 * Every entry that ships with the site, so Fly Away is not empty on a new
 * device. The repo is public: keep only general facts in these files, never
 * grades, scores, notes or emails to real people. Those belong in a private
 * import file. Ids are part of the URL and of saved edits, so don't change them.
 */
export const FLY_AWAY_ENTRIES: ReadonlyArray<FlyAwayItem> = [
  ...FLY_AWAY_UNIVERSITIES,
  ...FLY_AWAY_SCHOLARSHIPS,
  ...FLY_AWAY_PROFESSORS,
  ...FLY_AWAY_MIGRATION
];
