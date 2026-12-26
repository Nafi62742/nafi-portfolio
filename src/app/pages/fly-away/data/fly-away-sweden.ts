import { FlyAwayInfo } from '@models/fly-away.models';
import { fact } from '@pages/fly-away/data/fly-away-builder';

const SI: string = 'https://si.se';
const SI_PROGRAMS: string = `${SI}/app/uploads/2026/11/tillganglighetsanpassad-eligible-master-programmes-sgp-2027_2028-3.pdf`;
const MIGRATION: string = 'https://www.migrationsverket.se/en';
const PERMIT: string = `${MIGRATION}/you-want-to-apply/study/higher-education.html`;

/** What the application and the scholarship entry for Sweden have in common. */
export const SWEDEN: {
  scholarshipLink: string;
  permitLink:      string;
  programs:        Array<FlyAwayInfo>;
  moving:          Array<FlyAwayInfo>;
} = {
  scholarshipLink: `${SI}/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/`,
  permitLink: PERMIT,
  programs: [
    fact('courses', 'Programs that count', 'Only programs on the Swedish Institute\'s list for 2027/28, taught in English. The fields are governance, public health, entrepreneurship and innovation, and STEM.', SI_PROGRAMS),
    fact('courses', 'Computing programs on the list', 'Linköping: Computer Science, Statistics and Machine Learning, Cybersecurity. Gothenburg: Computer Science, Human-centered AI. Chalmers: Mathematics, Statistics and Data Science. Blekinge: AI and Machine Learning. Skövde: Data Science. Only part of the list was read, so check yours in it.', SI_PROGRAMS)
  ],
  moving: [
    fact('visa', 'Money to show', 'SEK 10,656 a month for applications made in 2026. The 2027 amount was not published yet.', PERMIT),
    fact('visa', 'Permit fee', 'SEK 1,500 for an adult. Some scholarship holders pay nothing.', PERMIT),
    fact('visa', 'Family', 'A partner can apply too. Show SEK 4,440 a month more for a partner and SEK 2,664 for each child.', PERMIT),
    fact('visa', 'After graduation', 'A permit of up to 1 year to look for work or start a business.', `${MIGRATION}/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html`),
    fact('jobs', 'Hours allowed', 'Up to 15 hours a week. There is no limit in June, July and August, or after two semesters of study.', PERMIT)
  ]
};
