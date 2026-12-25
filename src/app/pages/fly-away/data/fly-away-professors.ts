import { FlyAwayInfo, FlyAwayItem } from '@models/fly-away.models';
import { entry, fact, template } from '@pages/fly-away/data/fly-away-builder';
import { FLY_AWAY_UNIVERSITIES } from '@pages/fly-away/data/fly-away-universities';

/** When the facts were last checked, as an ISO timestamp. */
const CHECKED: string = '2026-12-25T00:00:00.000Z';

const UBC: string = 'https://www.grad.ubc.ca/prospective-students/application-admission/finding-supervisor';
const MEMORIAL: string = 'https://www.mun.ca/computerscience/graduate-students/info-for-applicants/';
const WASHINGTON: string = 'https://www.cs.washington.edu/academics/graduate/phd-program/phd-admissions/faq/';
const CARNEGIE_MELLON: string = 'https://www.cs.cmu.edu/education/graduate-admissions';
const CURTIN: string = 'https://www.curtin.edu.au/study/applying/research/';
const UOW: string = 'https://www.uow.edu.au/research/graduate-research/future-students/find-a-supervisor/';

/** Advice that is the same in every country. The parts without a link are general advice. */
const EVERYWHERE: Array<FlyAwayInfo> = [
  fact('steps', 'Read first', 'Read the program page, two or three recent papers and the theses the professor supervised. Write down one idea you could add to.', UBC),
  fact('steps', 'Write to one person at a time', 'Use their name and correct title, and say why you chose them. Universities ask you not to send the same email to many people.', UBC),
  fact('steps', 'Keep it short', 'Aim for about 150 to 200 words: who you are, why them, what you can bring and one clear question. Attach a CV and transcript as PDF.'),
  fact('steps', 'Follow up once', 'If there is no answer after about two weeks, send one short reminder. After that, write to someone else.'),
  fact('steps', 'Track it here', 'Use Add in this tab for each professor you write to, with the date and the status.')
];

/** Email templates with blanks. They hold no personal details. */
const TEMPLATES: Array<FlyAwayInfo> = [
  template(
    'First email',
    'Fill in every part in square brackets. Change the second paragraph for each professor.',
    'Prospective [MSc/PhD] student for [term and year]: [research topic]',
    `Dear Professor [last name],

I am a software developer with a bachelor's degree in [subject] from [university]. I plan to apply for the [program] at [university], starting in [term and year].

I read your paper "[title]" ([year]). [One sentence on what interested you.] I would like to work on [topic or question], because [reason].

My related experience is [one project or paper, with its result]. I have attached my CV and transcript.

Are you planning to take new students for [term and year]? If so, I would be glad to share a short research idea or have a call.

Thank you for your time.

Kind regards,
[Your name]
[Link to your portfolio]`
  ),
  template(
    'Follow-up',
    'Send it once, about two weeks later, as a reply to your first email.',
    'Re: Prospective [MSc/PhD] student for [term and year]: [research topic]',
    `Dear Professor [last name],

I wrote to you on [date] about joining your group as a [MSc/PhD] student in [term and year]. I am still very interested in your work on [topic].

Are you taking new students? If not, I would be grateful if you could suggest a colleague who works on this topic.

Kind regards,
[Your name]`
  ),
  template(
    'After a positive reply',
    'Reply within a day or two.',
    'Re: [their subject line]',
    `Dear Professor [last name],

Thank you for your reply. I have attached [what they asked for].

I am free for a call on [two or three times, with the time zone]. I would like to ask about the project, how students in your group are funded, and what you expect in the application.

Kind regards,
[Your name]`
  )
];

/**
 * Lists the professors that the built-in programs of one country name.
 *
 * @param country - Country to list
 * @returns One fact for each professor, with the university in the text
 */
function professorsIn(country: string): Array<FlyAwayInfo> {
  return FLY_AWAY_UNIVERSITIES
    .filter((item: FlyAwayItem) => item.country === country)
    .flatMap((item: FlyAwayItem) => item.info
      .filter((info: FlyAwayInfo) => info.section === 'professors')
      .map((info: FlyAwayInfo) => fact('professors', info.title, `${item.organisation}. ${info.text}`, info.link)));
}

/** Built-in guides for contacting professors in Canada, the USA and Australia. */
export const FLY_AWAY_PROFESSORS: ReadonlyArray<FlyAwayItem> = [
  entry({
    id: 'professors-canada',
    kind: 'professor',
    name: 'How to approach professors in Canada',
    organisation: 'Thesis degrees',
    country: 'Canada',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: UBC,
    updatedAt: CHECKED,
    documents: ['Shortlist of 5 to 10 professors', 'One-page CV', 'Transcript', 'First email for each one'],
    info: [
      fact('steps', 'Is it needed?', 'Often yes for a thesis degree. Some programs want a supervisor\'s agreement before you apply, and others assign one in the first year. Course-based degrees don\'t need one.', UBC),
      fact('steps', 'Windsor and Memorial', 'Windsor: contact a supervisor before you apply. Memorial: a thesis student needs one, and late applications count only with a supervisor\'s support.', MEMORIAL),
      ...EVERYWHERE,
      fact('timeline', 'When to write', 'Two to three months before the deadline is a good aim. For Windsor (15 April 2027) and Memorial (1 April 2027), that means January.'),
      fact('professors', 'Where to look', 'UBC\'s directory lists about 2,200 supervisors and can be filtered. Most universities have a similar page.', 'https://www.grad.ubc.ca/prospective-students/research-supervisors'),
      ...professorsIn('Canada'),
      ...TEMPLATES
    ]
  }),
  entry({
    id: 'professors-usa',
    kind: 'professor',
    name: 'How to approach professors in the USA',
    organisation: 'PhD and research degrees',
    country: 'USA',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: WASHINGTON,
    updatedAt: CHECKED,
    documents: ['List of programs and their contact rules', 'Statement of purpose that names professors', 'Three recommendation letters'],
    info: [
      fact('steps', 'Is it needed?', 'Usually not. A committee decides at many computer science departments. Washington says contact is neither needed nor expected.', WASHINGTON),
      fact('steps', 'Name them in the application', 'Washington strongly encourages naming the professors you want to work with, because it sends your application to the right reviewers.', WASHINGTON),
      fact('steps', 'If you do write', 'Ask a real question about their research. Carnegie Mellon welcomes that. Don\'t ask for your chances or for admission.', CARNEGIE_MELLON),
      ...EVERYWHERE,
      fact('timeline', 'When to write', 'September to November, before the December deadlines. For Fall 2028, start in September 2027.'),
      fact('timeline', 'Deadlines last time', 'For Fall 2027: Carnegie Mellon on 9 December 2026 and Washington on 15 December 2026.', CARNEGIE_MELLON),
      fact('professors', 'Carnegie Mellon', 'Faculty directory with research areas and emails.', 'https://www.cs.cmu.edu/directory/index'),
      ...TEMPLATES
    ]
  }),
  entry({
    id: 'professors-australia',
    kind: 'professor',
    name: 'How to approach professors in Australia',
    organisation: 'Research degrees',
    country: 'Australia',
    intake: null,
    opensOn: null,
    deadline: null,
    amount: null,
    link: CURTIN,
    updatedAt: CHECKED,
    documents: ['Shortlist of 5 to 10 supervisors', 'CV', 'Transcripts', 'Two-page research proposal'],
    info: [
      fact('steps', 'Is it needed?', 'Yes for a PhD or research master\'s. You find the supervisor yourself, before the application. A coursework master\'s doesn\'t need one.', CURTIN),
      fact('steps', 'Curtin', 'Contact a registered supervisor, then send an expression of interest with a CV, transcripts and a proposal. You can apply only after an invitation.', CURTIN),
      fact('steps', 'Research proposal', 'About two pages plus references: introduction, background, aims, method and timeline.', CURTIN),
      fact('steps', 'Wollongong', 'Shortlist 5 to 10 supervisors, email them, then discuss it by email or video. You will have at least two supervisors.', UOW),
      ...EVERYWHERE,
      fact('timeline', 'When to write', 'Curtin has no fixed deadline for research degrees, but its PhD scholarship window is 1 to 31 July. Start in April or May.', 'https://www.curtin.edu.au/study/scholarships/research-training-program-rtp-scholarships/'),
      fact('professors', 'Curtin supervisors', 'Search by topic.', 'https://profiles.curtin.edu.au/?query=&type=supervisors'),
      fact('professors', 'Wollongong Scholars', 'Search by keyword.', 'https://scholars.uow.edu.au/'),
      ...professorsIn('Australia'),
      ...TEMPLATES
    ]
  })
];
