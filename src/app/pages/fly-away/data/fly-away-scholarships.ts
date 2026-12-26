import { FlyAwayInfo, FlyAwayItem } from '@models/fly-away.models';
import { entry, fact } from '@pages/fly-away/data/fly-away-builder';
import { SWEDEN } from '@pages/fly-away/data/fly-away-sweden';

/** When the facts were last checked, as an ISO timestamp. */
const CHECKED: string = '2026-12-25T00:00:00.000Z';
const CHECKED_SWEDEN: string = '2026-12-26T00:00:00.000Z';

const WINDSOR: string = 'https://www.uwindsor.ca/graduate-studies';
const VECTOR: string = 'https://vectorinstitute.ai/information-for-prospective-students/';
const ALBERTA: string = 'https://www.ualberta.ca/en/computing-science/graduate-studies/financial-support-and-awards/index.html';
const WATERLOO: string = 'https://uwaterloo.ca/current-graduate-students/awards-and-funding/international-student-funding';
const MEMORIAL: string = 'https://www.mun.ca/become/graduate/tuition-fees-and-funding/graduate-funding--scholarships/';
const FULBRIGHT: string = 'https://bd.usembassy.gov/fulbright-foreign-student-program-announcement/';
const STANFORD: string = 'https://knight-hennessy.stanford.edu';
const AAUW: string = 'https://www.aauw.org/resources/programs/fellowships-grants/aauw-international-fellowships/';
const AUSTRALIA_AWARDS: string = 'https://australiaawardssouthasiamongolia.org/scholarships/';
const CURTIN: string = 'https://scholarships.curtin.edu.au/Scholarship/';
const CURTIN_RTP: string = 'https://www.curtin.edu.au/study/scholarships/research-training-program-rtp-scholarships/';
const UOW: string = 'https://www.uow.edu.au/study/scholarships/international';
const UOW_IPTA: string = 'https://www.uow.edu.au/research/graduate-research/scholarships/items/-international-postgraduate-tuition-awards-ipta.php';

const SI_SUMMARY: string = 'https://www.opportunitiesforafricans.com/swedish-institute-scholarships-2027-for-global-professionals-for-masters-level-studies-in-sweden/';
const SI_GUIDE: string = 'https://opportunitiesforyouth.org/2026/10/21/swedish-institute-si-scholarship-2026-for-global-professionals-fully-funded-masters-in-sweden/';
const ADMISSIONS_DATES: string = 'https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates/';

/** Rules for studying in the USA. */
const USA: Array<FlyAwayInfo> = [
  fact('visa', 'Bangladesh', 'Visa bonds are reported for visitor visas (B-1/B-2), not for student visas. US entry rules changed several times in 2026, so check the embassy page before you pay any fee.', 'https://bd.usembassy.gov/'),
  fact('visa', 'Length of stay', 'A rule of 17 July 2026 replaces open-ended student stays with a fixed period. A court is reported to have paused it in September 2026.', 'https://studyinthestates.dhs.gov/'),
  fact('careers', 'Work after the degree', '12 months of Optional Practical Training at each education level.', 'https://studyinthestates.dhs.gov/students/training-opportunities-in-the-united-states'),
  fact('careers', 'STEM extension', '24 more months for a listed STEM degree, with an employer that uses E-Verify.', 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students')
];

/** Built-in scholarships and other funding in Canada, the USA, Australia and Sweden. */
export const FLY_AWAY_SCHOLARSHIPS: ReadonlyArray<FlyAwayItem> = [
  entry({
    id: 'scholarship-ontario-graduate',
    kind: 'scholarship',
    name: 'Ontario Graduate Scholarship (Windsor)',
    organisation: 'Government of Ontario',
    country: 'Canada',
    intake: '2027–28',
    opensOn: null,
    deadline: '2027-01-06',
    amount: 'Up to $15,000 a year',
    link: `${WINDSOR}/620/ogs`,
    updatedAt: CHECKED,
    documents: ['Ask Windsor if applicants abroad can apply', 'Application form', 'Transcripts', 'References'],
    info: [
      fact('study', 'Check this first', 'International places are few. Ottawa asks for a study permit, and Waterloo accepts only current students. Windsor\'s page does not say, so ask before you prepare anything.', 'https://www.uottawa.ca/study/graduate-studies/funding-financing/awards/ontario'),
      fact('apply', 'Grades', 'An average of at least 80%. All subjects are eligible.', `${WINDSOR}/620/ogs`),
      fact('apply', 'How to apply', 'Send the application to the department. Each Ontario university runs its own competition with its own deadline.', `${WINDSOR}/620/ogs`),
      fact('timeline', '6 January 2027', 'Windsor\'s deadline for 2027–28.', `${WINDSOR}/620/ogs`),
      fact('funding', 'Value', '$5,000 per term for 2 or 3 terms.', `${WINDSOR}/620/ogs`)
    ]
  }),
  entry({
    id: 'scholarship-windsor-entrance',
    kind: 'scholarship',
    name: 'Windsor Graduate Entrance Awards',
    organisation: 'University of Windsor',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: null,
    amount: '$7,500 (master\'s), $30,000 (PhD)',
    link: `${WINDSOR}/456/scholarships-and-awards`,
    updatedAt: CHECKED,
    documents: ['Complete admission application', 'Check the entrance award deadline'],
    info: [
      fact('study', 'Who can get it', 'International applicants to research degrees with an average of at least 80% or equivalent. The Master of Applied Computing is excluded.', `${WINDSOR}/456/scholarships-and-awards`),
      fact('apply', 'How to apply', 'No separate form. The program recommends applicants from their admission application.', `${WINDSOR}/456/scholarships-and-awards`),
      fact('timeline', 'Deadline', 'The program deadline or the entrance award deadline, whichever is earlier.', `${WINDSOR}/365/scholarship-deadlines`),
      fact('funding', 'Value', '$2,500 per term: 3 terms for a master\'s and 12 terms for a PhD. It cannot be held together with the Ontario Graduate Scholarship.', `${WINDSOR}/456/scholarships-and-awards`)
    ]
  }),
  entry({
    id: 'scholarship-vector-ai',
    kind: 'scholarship',
    name: 'Vector Scholarship in AI',
    organisation: 'Vector Institute',
    country: 'Canada',
    intake: '2027–28',
    opensOn: null,
    deadline: null,
    amount: '$17,500',
    link: VECTOR,
    updatedAt: CHECKED,
    documents: ['Apply to a recognised AI master\'s in Ontario', 'Ask the program about its nomination deadline'],
    info: [
      fact('study', 'Who can get it', 'Strong applicants to AI master\'s programs in Ontario, including international ones.', VECTOR),
      fact('apply', 'How to apply', 'You cannot apply yourself. The university program nominates you, and each one sets an earlier internal deadline.', VECTOR),
      fact('timeline', 'Last round', 'Nominations for 2026–27 closed on 18 March 2026. No dates for 2027–28 were found yet.', 'https://vectorinstitute.ai/?p=20336'),
      fact('funding', 'Value', '$17,500 for one year.', VECTOR)
    ]
  }),
  entry({
    id: 'scholarship-alberta-assistantship',
    kind: 'scholarship',
    name: 'Computing Science assistantships',
    organisation: 'University of Alberta',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: null,
    amount: 'At least $30,800 (master\'s) or $31,800 (PhD)',
    link: ALBERTA,
    updatedAt: CHECKED,
    documents: ['Apply to the thesis route', 'Confirm the current minimum'],
    info: [
      fact('study', 'Who can get it', 'Thesis students. Most are admitted with funding as a teaching or research assistant. Course-based students pay for themselves.', 'https://www.ualberta.ca/en/computing-science/graduate-studies/programs-and-admissions/applications-and-admissions/frequently-asked-questions.html'),
      fact('apply', 'How to apply', 'Apply to the thesis program. Funding comes with the offer.', ALBERTA),
      fact('funding', 'Value', 'A minimum of $30,800 for a master\'s and $31,800 for a PhD, plus extra for international students because their tuition is higher. Parts of this page are old, so confirm the amounts.', ALBERTA)
    ]
  }),
  entry({
    id: 'scholarship-waterloo-imae',
    kind: 'scholarship',
    name: 'International Master\'s Award of Excellence',
    organisation: 'University of Waterloo',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: null,
    amount: '$2,500 per term, up to 5 terms',
    link: WATERLOO,
    updatedAt: CHECKED,
    documents: ['Apply to a research master\'s'],
    info: [
      fact('study', 'Who can get it', 'International students who enter a research master\'s.', WATERLOO),
      fact('apply', 'How to apply', 'The faculty nominates students from their admission application.', WATERLOO),
      fact('funding', 'Value', '$2,500 per term for up to 5 terms, $12,500 in total.', WATERLOO)
    ]
  }),
  entry({
    id: 'scholarship-memorial-package',
    kind: 'scholarship',
    name: 'Memorial graduate funding package',
    organisation: 'Memorial University',
    country: 'Canada',
    intake: 'January 2028',
    opensOn: null,
    deadline: '2027-04-01',
    amount: 'Fellowship $4,000 to $12,000 a year, plus more',
    link: MEMORIAL,
    updatedAt: CHECKED,
    documents: ['Supervisor\'s support', 'Apply to the thesis route'],
    info: [
      fact('study', 'Who can get it', 'Thesis students. The course route has no funding.', MEMORIAL),
      fact('apply', 'How to apply', 'Considered automatically with the admission application.', MEMORIAL),
      fact('timeline', '1 April 2027', 'Application deadline of the thesis route for January 2028.', 'https://www.mun.ca/computerscience/graduate-students/info-for-applicants/'),
      fact('funding', 'Value', 'It can include a fellowship of $4,000 to $12,000 a year, an assistantship of $3,000 to $6,000, and $3,000 to $15,000 a year from the supervisor.', MEMORIAL)
    ]
  }),
  entry({
    id: 'scholarship-fulbright-bangladesh',
    kind: 'scholarship',
    name: 'Fulbright Foreign Student Program (Bangladesh)',
    organisation: 'US Embassy in Dhaka',
    country: 'USA',
    intake: 'Fall 2028',
    opensOn: null,
    deadline: null,
    amount: 'Grant for 1 to 2 years of a master\'s',
    link: FULBRIGHT,
    updatedAt: CHECKED,
    documents: ['Check that your job fits', 'English test', 'Transcripts', 'References'],
    info: [
      fact('study', 'Who can get it', 'Junior university teachers, and junior to mid-level staff of research organisations, think tanks and NGOs in Bangladesh. A job at a private software company is not on that list.', FULBRIGHT),
      fact('apply', 'Requirements', 'A Bangladeshi citizen living in Bangladesh, with a 4-year bachelor\'s, strong grades and no master\'s from another country.', FULBRIGHT),
      fact('apply', 'English', 'The general program asks for TOEFL iBT 79 to 80 or IELTS 6.5. The Bangladesh round may ask for more.', 'https://foreign.fulbrightonline.org/applicants'),
      fact('timeline', 'Last round', 'It closed on 11 July 2026 for a start in September 2027. The next call is not announced yet.', FULBRIGHT),
      ...USA
    ]
  }),
  entry({
    id: 'scholarship-knight-hennessy',
    kind: 'scholarship',
    name: 'Knight-Hennessy Scholars',
    organisation: 'Stanford University',
    country: 'USA',
    intake: 'Fall 2028',
    opensOn: null,
    deadline: null,
    amount: 'Tuition, living and travel stipend',
    link: `${STANFORD}/admission/preparing-your-applications/application-deadlines`,
    updatedAt: CHECKED,
    documents: ['Knight-Hennessy application', 'Stanford degree application'],
    info: [
      fact('study', 'Who can get it', 'Anyone who is also admitted to a full-time Stanford graduate degree. There are no limits on country, age or field. For the 2027 group, the bachelor\'s had to be from January 2020 or later.', `${STANFORD}/admission/before-you-apply/eligibility`),
      fact('apply', 'How to apply', 'Two separate applications: one to Knight-Hennessy and one to the Stanford degree.', `${STANFORD}/admission/preparing-your-applications/application-deadlines`),
      fact('timeline', 'Next round', 'Applications for 2028 open in summer 2027. The last deadline was 6 October 2026.', `${STANFORD}/admission/preparing-your-applications/application-deadlines`),
      fact('funding', 'Value', 'Tuition, a living stipend and one travel stipend a year: up to 6 quarters for a master\'s and 12 for a PhD.', `${STANFORD}/program-overview/funding`),
      ...USA
    ]
  }),
  entry({
    id: 'scholarship-us-assistantships',
    kind: 'scholarship',
    name: 'Graduate assistantships in the USA',
    organisation: 'Computer science departments',
    country: 'USA',
    intake: 'Fall 2028',
    opensOn: null,
    deadline: null,
    amount: 'Tuition waiver and stipend',
    link: 'https://www.cs.wisc.edu/grad/programs/funding/',
    updatedAt: CHECKED,
    documents: ['List of funded PhD programs', 'Statement of purpose', 'Three recommendation letters', 'English test'],
    info: [
      fact('study', 'What it is', 'Paid teaching or research work. It is the most common funding for PhD students, and much rarer for master\'s students.', 'https://siebelschool.illinois.edu/admissions/financial-aid'),
      fact('apply', 'How to apply', 'Usually with the PhD application itself. Teaching posts can also need proof of spoken English.', 'https://catalog.illinois.edu/graduate/engineering/computer-science-phd/'),
      fact('timeline', 'When to apply', 'Once a year. For Fall 2027, Carnegie Mellon closed on 9 December 2026 and Washington on 15 December, so plan for Fall 2028.', 'https://www.cs.cmu.edu/education/graduate-admissions'),
      fact('funding', 'Wisconsin–Madison', 'Tuition waiver and stipend. Many PhD-track students get a 4-year guarantee.', 'https://www.cs.wisc.edu/grad/programs/funding/'),
      fact('funding', 'Illinois', 'PhD students get a stipend and a full tuition waiver as a research or teaching assistant.', 'https://siebelschool.illinois.edu/admissions/financial-aid'),
      fact('funding', 'Washington', '3 years of guaranteed support for PhD students.', 'https://www.cs.washington.edu/academics/graduate/phd-program/phd-admissions/faq/'),
      ...USA
    ]
  }),
  entry({
    id: 'scholarship-aauw-international',
    kind: 'scholarship',
    name: 'AAUW International Fellowship (for women)',
    organisation: 'AAUW',
    country: 'USA',
    intake: '2028–29',
    opensOn: null,
    deadline: null,
    amount: '$20,000 (master\'s), $25,000 (PhD)',
    link: AAUW,
    updatedAt: CHECKED,
    documents: ['Admission letter', 'Two recommendation letters', 'Transcripts', 'English test'],
    info: [
      fact('study', 'Who can get it', 'Applicants must identify as a woman, not be US citizens or residents, and be in a first master\'s or PhD in a STEM field such as computer science.', AAUW),
      fact('apply', 'Requirements', 'A grade average of at least 3.5 out of 4.0, and TOEFL iBT 79 or IELTS 6.5.', AAUW),
      fact('timeline', 'Last round', 'Open from 17 August to 17 September 2026 for 2027–28. The next dates are not announced yet.', AAUW),
      ...USA
    ]
  }),
  entry({
    id: 'scholarship-australia-awards',
    kind: 'scholarship',
    name: 'Australia Awards Scholarship (Bangladesh)',
    organisation: 'Australian Government',
    country: 'Australia',
    intake: '2028',
    opensOn: '2027-02-01',
    deadline: '2027-04-30',
    amount: 'Full tuition, flights, living costs and insurance',
    link: 'https://australiaawardsbangladesh.org/opportunities/',
    updatedAt: CHECKED,
    documents: ['Check the priority fields', 'English test', 'Transcripts', 'References'],
    info: [
      fact('study', 'Who can get it', 'Citizens of Bangladesh, for full-time postgraduate study in fields that matter for the country\'s development. Check that a computing degree fits the list when the round opens.', 'https://australiaawardsbangladesh.org/opportunities/'),
      fact('study', 'Condition', 'You must go back home for at least 2 years after the degree. This delays any move to Australia.', AUSTRALIA_AWARDS),
      fact('apply', 'How to apply', 'Online, in the Australia Awards system.', AUSTRALIA_AWARDS),
      fact('timeline', '1 February to 30 April 2027', 'The usual window each year. The Bangladesh site says only that it reopens in early 2027.', AUSTRALIA_AWARDS),
      fact('funding', 'Value', 'Full tuition, return flights, a contribution to living costs, and medical insurance.', 'https://www.australiaawardsbangladesh.org/')
    ]
  }),
  entry({
    id: 'scholarship-curtin-global',
    kind: 'scholarship',
    name: 'Curtin Global Scholarships',
    organisation: 'Curtin University',
    country: 'Australia',
    intake: '2027',
    opensOn: null,
    deadline: '2027-10-01',
    amount: '20% or 40% off tuition, or A$10,000',
    link: 'https://www.curtin.edu.au/study/scholarships/international-scholarships/',
    updatedAt: CHECKED,
    documents: ['Apply for a coursework master\'s in Perth'],
    info: [
      fact('study', 'Who can get it', 'International students of any nationality who pay their own fees and start in Western Australia.', `${CURTIN}?id=7986`),
      fact('apply', 'How to apply', 'For the 40% award there is no separate form: applicants are assessed with their course application.', `${CURTIN}?id=7985`),
      fact('timeline', '1 October 2027', 'The scholarships close. Apply for the course much earlier: 10 May 2027 for July 2027.', `${CURTIN}?id=7986`),
      fact('funding', 'Global Merit', '20% off tuition for the whole course, for distinction-level grades.', `${CURTIN}?id=7986`),
      fact('funding', 'Global Future Leaders', 'A$10,000 off tuition in two parts, for credit-level grades.', `${CURTIN}?id=7987`),
      fact('funding', 'John Curtin Global Excellence', '40% off tuition for the whole course, for an average of 95% or equivalent.', `${CURTIN}?id=7985`)
    ]
  }),
  entry({
    id: 'scholarship-curtin-rtp',
    kind: 'scholarship',
    name: 'Research Training Program at Curtin (PhD)',
    organisation: 'Curtin University',
    country: 'Australia',
    intake: '2028',
    opensOn: '2027-07-01',
    deadline: '2027-07-31',
    amount: 'See the current rates',
    link: CURTIN_RTP,
    updatedAt: CHECKED,
    documents: ['Supervisor at Curtin', 'CV', 'Transcripts', 'Research proposal', 'Expression of interest'],
    info: [
      fact('study', 'Who can get it', 'PhD applicants, international ones included. A master\'s by research is not eligible.', CURTIN_RTP),
      fact('apply', 'How to apply', 'Find a supervisor first, then send an expression of interest. You need an invitation to apply.', CURTIN_RTP),
      fact('timeline', '1 to 31 July', 'Window for the expression of interest each year. Invitations follow by the end of August and results in November.', CURTIN_RTP)
    ]
  }),
  entry({
    id: 'scholarship-wollongong-coursework',
    kind: 'scholarship',
    name: 'Wollongong coursework scholarships',
    organisation: 'University of Wollongong',
    country: 'Australia',
    intake: '2027',
    opensOn: null,
    deadline: null,
    amount: '20% or 30% off tuition',
    link: `${UOW}/`,
    updatedAt: CHECKED,
    documents: ['Apply for a coursework master\'s'],
    info: [
      fact('study', 'Who can get it', 'International students in a coursework degree at an Australian campus. Only one discount can be used.', `${UOW}/country-scholarship/`),
      fact('apply', 'How to apply', 'Nothing extra to send. Both are given with the course offer.', `${UOW}/country-scholarship/`),
      fact('funding', 'Country Scholarship', '20% off tuition for the whole course. Bangladesh is on the list.', `${UOW}/country-scholarship/`),
      fact('funding', 'Postgraduate Academic Excellence', '30% off tuition for an average of 85% or equivalent.', `${UOW}/postgraduate-academic-excellence-scholarship/`),
      fact('funding', 'Future Leaders', '100% off tuition with limited places and its own application. It was closed in December 2026.', `${UOW}/uow-future-leaders-scholarship/`)
    ]
  }),
  entry({
    id: 'scholarship-wollongong-ipta',
    kind: 'scholarship',
    name: 'Wollongong research tuition award (IPTA)',
    organisation: 'University of Wollongong',
    country: 'Australia',
    intake: '2028',
    opensOn: null,
    deadline: null,
    amount: 'Full tuition',
    link: UOW_IPTA,
    updatedAt: CHECKED,
    documents: ['Supervisor at Wollongong'],
    info: [
      fact('study', 'Who can get it', 'International students in a PhD or Master of Philosophy. Computer science is included. The full award goes to students who already have a stipend scholarship.', UOW_IPTA),
      fact('apply', 'How to apply', 'The supervisor sends the form, so agree on it with them first.', UOW_IPTA),
      fact('timeline', 'International research scholarships', 'Applications close in May of the year before you start.', 'https://www.uow.edu.au/study/international/apply/'),
      fact('funding', 'Value', 'Tuition for up to 4 years of a PhD or 2 years of a Master of Philosophy.', UOW_IPTA)
    ]
  }),
  entry({
    id: 'scholarship-si-global-professionals',
    kind: 'scholarship',
    name: 'SI Scholarship for Global Professionals',
    organisation: 'Swedish Institute',
    country: 'Sweden',
    intake: 'Autumn 2027',
    opensOn: '2027-02-08',
    deadline: '2027-02-24',
    amount: 'Full tuition, SEK 12,000 a month and SEK 15,000 for travel',
    link: SWEDEN.scholarshipLink,
    updatedAt: CHECKED_SWEDEN,
    documents: [
      'Apply for the master\'s by 15 January',
      'Pay the SEK 900 application fee by 1 February',
      'Count your work hours (3,000 needed)',
      'CV on the SI form',
      'Proof of work and leadership on the SI form, signed and stamped',
      'Two references on the SI form, signed and stamped',
      'Passport copy',
      'Motivation'
    ],
    info: [
      fact('study', 'Who can get it', 'Citizens of 34 countries, Bangladesh included, who have work and leadership experience.', SI_SUMMARY),
      fact('study', 'Do this first', 'Apply for the master\'s itself by 15 January 2027. Without that application you cannot get the scholarship. It has its own entry in the Applications tab.', SI_SUMMARY),
      fact('study', 'Check on the official page', 'The Swedish Institute\'s site could not be read for this research. The rules here come from scholarship sites that quote it, so confirm them there.', SWEDEN.scholarshipLink),
      ...SWEDEN.programs,
      fact('apply', 'Work experience', '3,000 hours before February 2027, from at most 3 employers. Full-time, part-time, freelance and your own business are reported to count.', SI_GUIDE),
      fact('apply', 'Leadership', 'Show it from a job, a business or voluntary work. No number of hours is set.', SI_SUMMARY),
      fact('apply', 'Who is excluded', 'Reported: people who study at or have a degree from a Swedish university, have lived in Sweden for 2 years or more, or already had an SI scholarship there.', SI_GUIDE),
      fact('apply', 'Documents', 'CV (up to 3 pages), proof of work and leadership, two references, a passport copy and a motivation. Use the Swedish Institute\'s own forms, and have the proof and references signed and stamped.', SI_GUIDE),
      fact('timeline', '15 January 2027', 'Last day to apply for the master\'s at University Admissions.', ADMISSIONS_DATES),
      fact('timeline', '1 February 2027', 'Last day for the SEK 900 fee and the documents.', ADMISSIONS_DATES),
      fact('timeline', '8 to 24 February 2027', 'The scholarship application is open. It closes at 14:59 Swedish time, 19:59 in Bangladesh.', SI_SUMMARY),
      fact('timeline', '1 April 2027', 'Master\'s admission results.', ADMISSIONS_DATES),
      fact('timeline', '22 April 2027', 'Scholarship results.', SI_SUMMARY),
      fact('funding', 'Tuition', 'Paid in full, straight to the university.', SI_SUMMARY),
      fact('funding', 'Living', 'SEK 12,000 a month, or SEK 144,000 for 12 months.', SI_SUMMARY),
      fact('funding', 'Travel', 'SEK 15,000, once.', SI_SUMMARY),
      fact('funding', 'Not covered', 'The SEK 900 application fee and anything for family. Insurance is reported as not included, so ask the university.', SI_SUMMARY),
      ...SWEDEN.moving
    ]
  })
];
