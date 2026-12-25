import { FlyAwayItem } from '@models/fly-away.models';
import { entry, fact } from '@pages/fly-away/data/fly-away-builder';

/** When the facts were last checked, as an ISO timestamp. */
const CHECKED: string = '2026-12-25T00:00:00.000Z';

const EXPRESS_ENTRY: string = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry';
const CRS: string = `${EXPRESS_ENTRY}/check-score/crs-criteria.html`;
const ROUNDS: string = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds.html';
const HOME_AFFAIRS: string = 'https://immi.homeaffairs.gov.au';
const AUSTRALIA_VISAS: string = `${HOME_AFFAIRS}/visas/getting-a-visa/visa-listing`;
const AUSTRALIA_POINTS: string = `${AUSTRALIA_VISAS}/skilled-work-regional-provisional-491/points-table`;
const AUSTRALIA_ROUNDS: string = `${HOME_AFFAIRS}/visas/working-in-australia/skillselect/rounds/invitation-rounds`;
const USCIS: string = 'https://www.uscis.gov/working-in-the-united-states';
const EB2: string = `${USCIS}/permanent-workers/employment-based-immigration-second-preference-eb-2`;

/**
 * Built-in skilled migration research for Canada, Australia and the USA. The
 * samples use a made-up applicant. General information, not legal advice.
 */
export const FLY_AWAY_MIGRATION: ReadonlyArray<FlyAwayItem> = [
  entry({
    id: 'migration-canada-express-entry',
    kind: 'migration',
    name: 'Express Entry',
    organisation: 'Immigration, Refugees and Citizenship Canada',
    country: 'Canada',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: '$1,590 per adult',
    link: `${EXPRESS_ENTRY}.html`,
    updatedAt: CHECKED,
    documents: ['IELTS General Training', 'Degree assessment', 'Proof of work experience', 'Proof of money', 'Express Entry profile'],
    info: [
      fact('routes', 'Federal Skilled Worker', 'For applicants abroad: a year of skilled work, English at CLB 7 and 67 of 100 points.', `${EXPRESS_ENTRY}/who-can-apply/federal-skilled-workers.html`),
      fact('routes', 'Canadian Experience Class', 'For people with skilled work experience in Canada.', `${EXPRESS_ENTRY}/who-can-apply/canadian-experience-class.html`),
      fact('routes', 'Our view', 'From abroad, entering the pool is realistic with strong English, but an invitation is unlikely without French or a provincial nomination. A Canadian master\'s and a year of work there bring the score into range.'),
      fact('points', 'English levels', 'IELTS General Training. CLB 7: 6.0 in every part. CLB 9: listening 8.0, and 7.0 in reading, writing and speaking.', `${EXPRESS_ENTRY}/documents/language-test.html`),
      fact('points', 'Test 1: 67 of 100 to enter', 'English up to 24, education 21 to 25, work 9 to 15, age 12 up to 35, job offer 10, adaptability up to 10. The education points were not readable on the official page, so confirm them.', `${EXPRESS_ENTRY}/who-can-apply/federal-skilled-workers.html`),
      fact('points', 'Test 2: the CRS score', 'For a single person: age 20 to 29 gives 110, a bachelor\'s 120, a master\'s 135, and each part of English 17 at CLB 7 or 31 at CLB 9. A year of work in Canada gives 40.', CRS),
      fact('points', 'Extra points', 'Provincial nomination 600, French level 7 in every part 50, Canadian degree 15 or 30, brother or sister in Canada 15.', CRS),
      fact('points', 'High-wage jobs', 'Software developers and engineers get 40 more after a year of work in Canada. A qualifying job offer gives 70 instead of the points for work in Canada.', `${EXPRESS_ENTRY}/check-score/high-wage.html`),
      fact('calculate', 'Official calculator', 'Work out the CRS score.', 'https://ircc.canada.ca/english/immigrate/skilled/crs-tool.asp'),
      fact('calculate', 'Sample', 'Made-up applicant: single, 28, bachelor\'s, 3 years of work abroad, CLB 9. Test 1 is 68, enough to enter. The CRS score is 429, below recent general rounds. With French level 7 it is 491.', CRS),
      fact('relatives', 'Who counts', 'An adult citizen or permanent resident in Canada: parent, grandparent, child, grandchild, brother or sister, aunt or uncle, niece or nephew. This gives 5 points in test 1. In the CRS score only a brother or sister counts.', CRS),
      fact('steps', '1. Take the English test', 'Aim for CLB 9 in every part. It adds the most points.', `${EXPRESS_ENTRY}/documents/language-test.html`),
      fact('steps', '2. Get the degree assessed', 'A degree from outside Canada needs an assessment before it gives points.', `${EXPRESS_ENTRY}/who-can-apply/federal-skilled-workers.html`),
      fact('steps', '3. Enter the pool', 'Make a profile and wait for a round of invitations. Pay the government fee only after an invitation.', `${EXPRESS_ENTRY}.html`),
      fact('rounds', '17 December 2026', 'Researchers with work experience in Canada: 518, as reported by immigration sites.', ROUNDS),
      fact('rounds', '16 December 2026', 'French speakers: 424.', ROUNDS),
      fact('rounds', '9 December 2026', 'Canadian Experience Class: 550. On 15 October it was 519.', ROUNDS),
      fact('rounds', '7 December 2026', 'Provincial nominees: 688, which includes the 600 points.', ROUNDS),
      fact('rounds', '26 November 2026', 'STEM jobs: 547. Software developers were not included.', ROUNDS),
      fact('changes', '3 November 2026', 'Canada changed its points on this date. Older guides and calculators can be wrong.', CRS),
      fact('costs', 'Government fee', '$1,590 per adult and $270 per child.', 'https://ircc.canada.ca/english/information/fees/fees.asp'),
      fact('costs', 'Money to show', '$15,263 for one person or $19,001 for two. Not needed for the Canadian Experience Class.', `${EXPRESS_ENTRY}/documents/proof-funds.html`)
    ]
  }),
  entry({
    id: 'migration-canada-provinces',
    kind: 'migration',
    name: 'Provincial and Atlantic programs',
    organisation: 'Provinces of Canada',
    country: 'Canada',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html',
    updatedAt: CHECKED,
    documents: ['Choose a province', 'Check its job list'],
    info: [
      fact('routes', 'Provincial nomination', 'Adds 600 points to the CRS score, which is enough for an invitation in practice. It often needs a job offer.', CRS),
      fact('routes', 'Newfoundland and Labrador graduates', 'A route for international graduates. It fits a degree at Memorial University.', 'https://www.gov.nl.ca/immigration/immigrating-to-newfoundland-and-labrador/provincial-nominee-program/applicants/international-graduate/'),
      fact('routes', 'Atlantic Immigration Program', 'For a job offer from an approved employer in the four Atlantic provinces.', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html'),
      fact('routes', 'Manitoba from abroad', 'Needs a connection to the province, such as a close relative, and 60 points on Manitoba\'s own test.', 'https://immigratemanitoba.com/immigrate-to-manitoba/skilled-worker-overseas/eligibility/'),
      fact('relatives', 'Manitoba', 'Aunts and uncles count. They must be citizens or permanent residents who have lived in Manitoba for at least a year.', 'https://immigratemanitoba.com/immigrate-to-manitoba/skilled-worker-overseas/eligibility/')
    ]
  }),
  entry({
    id: 'migration-australia-skilled',
    kind: 'migration',
    name: 'Skilled visas 189, 190 and 491',
    organisation: 'Department of Home Affairs',
    country: 'Australia',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: `${HOME_AFFAIRS}/visas/working-in-australia/skillselect`,
    updatedAt: CHECKED,
    documents: ['IELTS with 7 in every part', 'Skills assessment by ACS', 'Expression of interest'],
    info: [
      fact('routes', 'Visa 189', 'Permanent, with no sponsor. No extra points.', `${AUSTRALIA_VISAS}/skilled-independent-189/points-tested`),
      fact('routes', 'Visa 190', 'Permanent, nominated by a state or territory. 5 extra points.', `${AUSTRALIA_VISAS}/skilled-nominated-190`),
      fact('routes', 'Visa 491', 'Five years in a regional area, with permanent residence possible after three. 15 extra points.', `${AUSTRALIA_VISAS}/skilled-work-regional-provisional-491/application`),
      fact('routes', 'Software jobs', 'Software Engineer (261313) and Developer Programmer (261312) are on the list for all three visas.', `${HOME_AFFAIRS}/visas/working-in-australia/skill-occupation-list`),
      fact('routes', 'Our view', 'The points alone are not enough. The last 189 round had no software jobs, so a state nomination is the realistic route.', AUSTRALIA_ROUNDS),
      fact('points', 'At least 65 points', 'Age 25 to 32: 30. IELTS 7 in every part: 10, or 8 in every part: 20. Bachelor\'s or master\'s: 15. Single: 10. Valid until 30 June 2027.', AUSTRALIA_POINTS),
      fact('points', 'Work abroad', 'Under 3 years 0, 3 to 4 years 5, 5 to 7 years 10, and 8 or more 15. The Australian Computer Society decides which years count.', AUSTRALIA_POINTS),
      fact('points', 'Study in Australia', '5 points, and 5 more in a regional area. Perth and Wollongong count as regional.', AUSTRALIA_POINTS),
      fact('calculate', 'Sample', 'Made-up applicant: single, 28, bachelor\'s, IELTS 7, under 3 years of counted work. 30 + 10 + 15 + 10 = 65 for the 189, 70 for the 190 and 80 for the 491.', AUSTRALIA_POINTS),
      fact('relatives', 'Family sponsor for the 491', 'An aunt or uncle can sponsor you if they are a citizen or permanent resident and usually live in a regional area. Sydney, Melbourne and Brisbane don\'t count. It replaces a state nomination.', `${HOME_AFFAIRS}/visas/working-in-australia/regional-migration/eligible-regional-areas`),
      fact('steps', '1. Raise English', 'IELTS 7 in every part gives 10 points, and 8 gives 20.', AUSTRALIA_POINTS),
      fact('steps', '2. Get your skills assessed', 'The Australian Computer Society assesses software jobs. Check its fee and rules on its site.', 'https://www.acs.org.au/'),
      fact('steps', '3. Send an expression of interest', 'Then compare the state nomination lists. Wait for the new points test if you are not in a hurry.', `${HOME_AFFAIRS}/visas/working-in-australia/skillselect`),
      fact('rounds', '15 October 2026', 'Visa 189: 20,000 invitations, with no software engineer or programmer on the list.', AUSTRALIA_ROUNDS),
      fact('rounds', 'July to September 2026', 'State nominations for the 190: Tasmania 271 and Northern Territory 188. For the 491: Northern Territory 208, Western Australia 120 and Tasmania 96.', AUSTRALIA_ROUNDS),
      fact('changes', '1 July 2027', 'A new points test starts. It gives more weight to higher education, stronger English, skills and age.', 'https://minister.homeaffairs.gov.au/TonyBurke/Pages/new-skilled-migration-points-test-to-strengthen-australias-future-workforce.aspx'),
      fact('changes', '2 April 2027', 'Expressions of interest can be updated for the new test from this date.', `${HOME_AFFAIRS}/news-media/archive/article?itemId=1470`)
    ]
  }),
  entry({
    id: 'migration-usa-work',
    kind: 'migration',
    name: 'Work visas and green card',
    organisation: 'US Citizenship and Immigration Services',
    country: 'USA',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: `${USCIS}/permanent-workers`,
    updatedAt: CHECKED,
    documents: ['Check the current rules for Bangladesh'],
    info: [
      fact('routes', 'No points system', 'The USA has no route like Express Entry. Most people need an employer, and a US degree with work after it is the usual way in.', `${USCIS}/permanent-workers`),
      fact('routes', 'H-1B work visa', 'An employer registers you for a yearly lottery: 65,000 places, plus 20,000 for people with a US master\'s or higher.', 'https://www.meridiancase.ai/blog/h-1b-cap-season-timeline'),
      fact('routes', 'EB-2 national interest waiver', 'A green card without an employer. It needs a master\'s, or a bachelor\'s plus 5 years of growing experience, and work of national importance to the USA.', EB2),
      fact('steps', '1. US degree', 'A STEM degree allows 12 months of work, and 24 more with the STEM extension.', `${USCIS}/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students`),
      fact('steps', '2. H-1B through the employer', 'You can be registered in each year of that work period.'),
      fact('steps', '3. Green card', 'Through the employer, or by yourself with the national interest waiver.', EB2),
      fact('changes', 'H-1B lottery', 'Since 27 February 2026, better-paid jobs get more entries: 4 at the highest wage level and 1 at the lowest. The dates for March 2027 are not announced yet.', 'https://www.visaverge.com/h1b/h1b-cap-registration-selection-wage-weighted-lottery-dates-fees/'),
      fact('changes', 'Green cards for Bangladesh', 'The USA stopped issuing immigrant visas to Bangladeshis on 21 January 2026. Reports disagree on whether this has ended, so check the embassy page.', 'https://bdnews24.com/bangladesh/89761192d937')
    ]
  })
];
