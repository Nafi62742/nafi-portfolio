import { FlyAwayInfo, FlyAwayItem } from '@models/fly-away.models';
import { entry, fact } from '@pages/fly-away/data/fly-away-builder';
import { SWEDEN } from '@pages/fly-away/data/fly-away-sweden';

/** When the facts were last checked, as an ISO timestamp. */
const CHECKED_CANADA: string = '2026-12-21T00:00:00.000Z';
const CHECKED_GERMANY: string = '2026-12-25T00:00:00.000Z';
const CHECKED_AUSTRALIA: string = '2026-12-25T00:00:00.000Z';
const CHECKED_SWEDEN: string = '2026-12-26T00:00:00.000Z';

const IRCC: string = 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada';
const WINDSOR: string = 'https://www.uwindsor.ca';
const MEMORIAL: string = 'https://www.mun.ca';
const HILDESHEIM: string = 'https://www.ismll.uni-hildesheim.de/da';
const HOME_AFFAIRS: string = 'https://immi.homeaffairs.gov.au';
const CURTIN: string = 'https://www.curtin.edu.au';
const CURTIN_COMPUTING: string = `${CURTIN}/study/offering/course-pg-master-of-computing--mc-comp/`;
const CURTIN_UNITS: string = 'https://handbook.curtin.edu.au/courses/course-pg-computer-science-major-m-comp--mjrp-compsv4';
const UOW: string = 'https://www.uow.edu.au';
const UOW_COMPUTER_SCIENCE: string = `${UOW}/study/courses/master-of-computer-science/`;
const UOW_HANDBOOK: string = 'https://courses.uow.edu.au/courses/2027/431';
const ADMISSIONS_SWEDEN: string = 'https://www.universityadmissions.se/en';
const ADMISSIONS_DATES: string = `${ADMISSIONS_SWEDEN}/key-dates-and-deadlines/autumn-semester-dates/`;
const ADMISSIONS_FEE: string = `${ADMISSIONS_SWEDEN}/apply-to-masters/pay-your-application-fee-non-eueea-masters/`;

/** Rules that are the same for every Canadian university. */
const CANADA: Array<FlyAwayInfo> = [
  fact('visa', 'Money to show', '$23,448 for one person or $29,192 for two, plus the first year of tuition and travel.', `${IRCC}/study-permit/get-documents/financial-support.html`),
  fact('visa', 'After graduation', 'A work permit of up to 3 years.', `${IRCC}/work/after-graduation/about.html`),
  fact('visa', 'Spouse', 'May get an open work permit if the master\'s is 16 months or longer.', `${IRCC}/work/help-your-spouse-common-law-partner-work-canada.html`),
  fact('jobs', 'Hours allowed', 'Up to 24 hours a week off campus during terms.', `${IRCC}/work/work-off-campus.html`)
];

/** Facts shared by both Windsor programs. */
const WINDSOR_SHARED: Array<FlyAwayInfo> = [
  fact('apply', 'English', 'IELTS 6.5 overall, no part below 6.0 and only one part at 6.0.', `${WINDSOR}/graduate-studies/494/computer-science`),
  fact('costs', 'Other costs', 'About $2,800 a year in other fees and $23,448 for living. Check your own total with the fee estimator.', `${WINDSOR}/finance/fee-estimator`),
  fact('living', 'University residence', '$9,000 to $11,768 for two terms, plus a required meal plan.', `${WINDSOR}/residence/1723/fees`),
  fact('living', 'Off campus', 'A room is roughly $500 to $650 a month.', 'https://www.zumper.com/rent-research/windsor-on'),
  fact('jobs', 'Minimum wage in Ontario', '$17.95 an hour until 30 September 2027.', 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/minimum-wage'),
  fact('jobs', 'Campus jobs', 'Listed by the career centre.', `${WINDSOR}/careercentre/299/jobs-campus`),
  fact('careers', 'Software developer', 'Outlook for 2026 to 2028: Very limited. Median pay is $47.06 an hour.', 'https://www.jobbank.gc.ca/marketreport/outlook-occupation/22548/geo27233'),
  fact('careers', 'Computer systems developer', 'Outlook for 2026 to 2028: Moderate. Local work is mostly automotive and manufacturing.', 'https://www.jobbank.gc.ca/marketreport/outlook-occupation/22534/geo27233')
];

/** Facts shared by both Memorial routes. */
const MEMORIAL_SHARED: Array<FlyAwayInfo> = [
  fact('courses', 'Machine learning and AI', '6915 Machine Learning, 6936 Advanced Machine Learning, 6980 Algorithmic Techniques in AI, 6907 Data Mining.', `${MEMORIAL}/computerscience/graduate-students/regularly-offered-courses/`),
  fact('courses', 'Software and cloud', '6910 Services Computing, Semantic Web and Cloud Computing, 6905 Software Engineering.', `${MEMORIAL}/computerscience/graduate-students/regularly-offered-courses/`),
  fact('apply', 'Grades', '75% and/or Upper Second Class in computer science or engineering. The head of department can recommend an exception.', `${MEMORIAL}/university-calendar/school-of-graduate-studies/school-of-graduate-studies/32/9/`),
  fact('apply', 'English and documents', 'IELTS Academic 6.5, transcript, proof of degree, résumé and two references. The application fee is $120.', `${MEMORIAL}/become/graduate/apply-to-memorial/`),
  fact('costs', 'Other fees', 'About $1,424 a year.', `${MEMORIAL}/sgs/MinimumExpense.pdf`),
  fact('living', 'Burton\'s Pond Apartments', '$3,000 a semester on campus.', `${MEMORIAL}/residences/buildings/burtons-pond-apartments/`),
  fact('living', 'Off campus', 'Memorial estimates $1,050 a month for a room.', `${MEMORIAL}/sgs/MinimumExpense.pdf`),
  fact('jobs', 'Minimum wage in Newfoundland and Labrador', '$16.35 an hour. The graduate job program (GradSWEP) is paused for 2026–27.', 'https://www.gov.nl.ca/releases/2026/government-services/0226n02/'),
  fact('careers', 'Software developer', 'Outlook for 2026 to 2028: Moderate. Median pay is $43.96 an hour.', 'https://www.jobbank.gc.ca/marketreport/outlook-occupation/22548/NL')
];

/** Rules that are the same for both Australian universities. */
const AUSTRALIA: Array<FlyAwayInfo> = [
  fact('visa', 'Bringing a partner', 'Since 2 October 2026 most new student visa applicants cannot include a partner or children unless an exemption applies.', `${CURTIN}/study/international-students/living-australia/student-visas/`),
  fact('visa', 'Visa fee and money to show', 'Migration agents report a A$2,500 fee since 1 July 2026 and A$29,710 a year for living costs, plus tuition and travel. Not checked on the official page yet.', `${HOME_AFFAIRS}/visas/getting-a-visa/visa-listing/student-500`),
  fact('visa', 'Health cover', 'Arrange Overseas Student Health Cover before you apply, for the whole stay.', 'https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500'),
  fact('visa', 'After graduation', 'The Temporary Graduate visa (485) is reported as 2 years after a coursework master\'s, with an age limit of 35 for most people. Confirm both on the official page.', `${HOME_AFFAIRS}/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work`),
  fact('visa', 'Extra year', 'Perth and Wollongong both count as regional. Studying there and then living in a regional area for 2 years can give a second 485 visa of 1 year.', `${HOME_AFFAIRS}/visas/getting-a-visa/visa-listing/temporary-graduate-485/second-post-higher-education-work`),
  fact('jobs', 'Hours allowed', 'Up to 48 hours a fortnight while the course is in session, and unlimited hours in course breaks.', 'https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500'),
  fact('jobs', 'Minimum wage', 'A$26.44 an hour since 1 July 2026.', 'https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026')
];

const WINDSOR_FACULTY: string = `${WINDSOR}/science/computerscience/1046/faculty`;
const MEMORIAL_FACULTY: string = `${MEMORIAL}/computerscience/our-people/faculty-/`;
const MEMORIAL_RECRUITING: string = `${MEMORIAL}/computerscience/graduate-students/info-for-applicants/current-recruitment/`;
const WINDSOR_CALENDAR: string = `${WINDSOR}/secretariat/sites/uwindsor.ca.secretariat/files/graduate_calendar_spring_2026.pdf`;

/** Built-in university programs. */
export const FLY_AWAY_UNIVERSITIES: ReadonlyArray<FlyAwayItem> = [
  entry({
    id: 'windsor-msc-ai',
    kind: 'application',
    name: 'MSc in Computer Science (AI stream)',
    organisation: 'University of Windsor',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: '2027-04-15',
    amount: '$8,785 per term',
    link: `${WINDSOR}/graduate-studies/494/computer-science`,
    updatedAt: CHECKED_CANADA,
    documents: ['Transcripts', 'CV', 'Two references', 'IELTS result', 'Study Plan / Research Statement form'],
    info: [
      fact('study', 'What it is', 'A thesis degree with 5 courses and seminars. The AI stream is endorsed by the Vector Institute, and paid co-op is optional.', `${WINDSOR}/graduate-studies/494/computer-science`),
      fact('courses', 'AI', '8590 Statistical Learning, 8610 Neural Networks and Deep Learning, 8740 Machine Learning and Pattern Recognition, 8730 Natural Language Processing, 8510 Visual Processing.', WINDSOR_CALENDAR),
      fact('courses', 'Systems', '8350 Distributed Query Processing, 8150 Middleware and Web Engineering, 8550 Parallel Computation.', WINDSOR_CALENDAR),
      fact('apply', 'Grades', '70% average. The guideline for Bangladesh is 60% for admission and 70% for the entrance award.', `${WINDSOR}/graduate-studies/sites/uwindsor.ca.graduate-studies/files/december_2026_graduate_admission_workshop.pdf`),
      fact('apply', 'Supervisor', 'Contact one before you apply.', WINDSOR_FACULTY),
      fact('apply', 'Study plan form', 'Send it with transcripts, CV, two references and IELTS. The application fee is $125.', `${WINDSOR}/graduate-studies/sites/uwindsor.ca.graduate-studies/files/msc-study_plan-research_statement_feb.2022.pdf`),
      fact('timeline', '6 January 2027', 'Deadline of the Ontario Graduate Scholarship.', `${WINDSOR}/graduate-studies/620/ogs`),
      fact('timeline', '15 April 2027', 'Application deadline for Fall 2027.', `${WINDSOR}/graduate-studies/494/computer-science`),
      fact('costs', 'Tuition', '$8,785 per term, or $26,355 for three terms.', `${WINDSOR}/finance/fee-estimator`),
      fact('costs', 'First year in all', 'About $52,600: $26,355 tuition, $2,800 other fees and $23,448 for living.', `${WINDSOR}/finance/fee-estimator`),
      fact('funding', 'Graduate Assistantship', '$6,183.80 per term for 140 hours of work. Offered by the school, not guaranteed.', `${WINDSOR}/graduate-studies/473/gas-and-tas`),
      fact('funding', 'Master\'s Research Entrance Award', '$7,500 with an 80% average, or 70% for Bangladesh as a guideline.', `${WINDSOR}/graduate-studies/456/scholarships-and-awards`),
      fact('funding', 'Ontario Graduate Scholarship', 'Up to $15,000 with 80% in each of the last two years.', `${WINDSOR}/graduate-studies/620/ogs`),
      fact('funding', 'Vector Scholarship in AI', '$17,500. The program nominates students.', 'https://vectorinstitute.ai/information-for-prospective-students/'),
      fact('professors', 'Boubakeur Boufama', 'Computer vision, image processing, 3D vision.', WINDSOR_FACULTY),
      fact('professors', 'Luis Rueda', 'Machine learning, deep learning, bioinformatics.', WINDSOR_FACULTY),
      fact('professors', 'Alioune Ngom', 'Machine learning for bioinformatics.', WINDSOR_FACULTY),
      fact('professors', 'Jessica Chen', 'Video analytics, machine learning, software testing.', WINDSOR_FACULTY),
      fact('professors', 'Sherif Saad Ahmed', 'Cybersecurity, dependable computing, applied machine learning.', WINDSOR_FACULTY),
      fact('professors', 'Pooya Moradian Zadeh', 'Big data analytics, applied AI.', WINDSOR_FACULTY),
      fact('professors', 'Jianguo Lu', 'Deep learning, text and graph mining.', WINDSOR_FACULTY),
      fact('professors', 'Muhammad Asaduzzaman', 'Software engineering.', WINDSOR_FACULTY),
      ...WINDSOR_SHARED,
      ...CANADA
    ]
  }),
  entry({
    id: 'windsor-mac',
    kind: 'application',
    name: 'Master of Applied Computing',
    organisation: 'University of Windsor',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: '2027-05-15',
    amount: '$10,600 per term, four terms',
    link: `${WINDSOR}/graduate-studies/305/applied-computing`,
    updatedAt: CHECKED_CANADA,
    documents: ['Transcripts', 'CV', 'Two references', 'IELTS result'],
    info: [
      fact('study', 'What it is', '16 months, 10 courses with an internship or project. No supervisor is needed.', `${WINDSOR}/graduate-studies/305/applied-computing`),
      fact('timeline', '15 May 2027', 'Application deadline.', `${WINDSOR}/graduate-studies/305/applied-computing`),
      fact('costs', 'Tuition', '$10,600 per term for four terms, $42,400 in total.', `${WINDSOR}/graduate-studies/305/applied-computing`),
      fact('costs', 'First year in all', 'About $58,050: $31,800 tuition for three terms, $2,800 other fees and $23,448 for living.', `${WINDSOR}/finance/fee-estimator`),
      fact('funding', 'Entrance award', 'None for this program.', `${WINDSOR}/graduate-studies/305/applied-computing`),
      ...WINDSOR_SHARED,
      ...CANADA
    ]
  }),
  entry({
    id: 'memorial-msc-thesis',
    kind: 'application',
    name: 'MSc in Computer Science (thesis)',
    organisation: 'Memorial University',
    country: 'Canada',
    intake: 'January 2028',
    opensOn: null,
    deadline: '2027-04-01',
    amount: '$1,611 per semester, $9,666 in total',
    link: `${MEMORIAL}/computerscience/graduate-students/graduate-programs/msc-thesis-route/`,
    updatedAt: CHECKED_CANADA,
    documents: ['Supervisor\'s support', 'Transcript', 'Proof of degree', 'Résumé', 'Two references', 'IELTS Academic result'],
    info: [
      fact('study', 'What it is', '2 years, with 5 or more courses and a thesis. Starts in September or January.', `${MEMORIAL}/computerscience/graduate-students/graduate-programs/msc-thesis-route/`),
      fact('apply', 'Supervisor', 'Required for admission.', MEMORIAL_RECRUITING),
      fact('timeline', '1 April 2027', 'Deadline to start in January 2028.', `${MEMORIAL}/computerscience/graduate-students/info-for-applicants/`),
      fact('timeline', 'Fall 2027', 'That deadline was 1 December 2026. Later applications are considered only with a supervisor\'s support.', `${MEMORIAL}/computerscience/graduate-students/info-for-applicants/`),
      fact('costs', 'Tuition', '$1,611 per semester for six semesters, $9,666 in total.', `${MEMORIAL}/finance/graduate-student-tuition-and-fees/`),
      fact('costs', 'First year in all', 'About $27,000 with tuition, fees and living, by Memorial\'s 2025–26 estimate.', `${MEMORIAL}/sgs/MinimumExpense.pdf`),
      fact('funding', 'Funding package', 'Considered automatically. It can include a fellowship of $4,000 to $12,000 a year, an assistantship of $3,000 to $6,000, and $3,000 to $15,000 a year from the supervisor.', `${MEMORIAL}/become/graduate/tuition-fees-and-funding/graduate-funding--scholarships/`),
      fact('professors', 'Kaiyang Liu', 'Cloud computing, distributed deep learning. Looking for MSc and PhD students.', MEMORIAL_RECRUITING),
      fact('professors', 'Karteek Popuri', 'Medical image analysis, computer vision. Advertises funded PhD places.', MEMORIAL_RECRUITING),
      fact('professors', 'Matthew Hamilton', 'Medical images, visual analytics.', MEMORIAL_FACULTY),
      fact('professors', 'Terrence Tricco', 'AI, data analytics, scientific computing.', MEMORIAL_FACULTY),
      fact('professors', 'Xianta Jiang', 'Machine learning, wearable computing, biometrics.', MEMORIAL_FACULTY),
      fact('professors', 'Oscar Meruvia-Pastor', 'Computer vision, graphics, extended reality.', MEMORIAL_FACULTY),
      ...MEMORIAL_SHARED,
      ...CANADA
    ]
  }),
  entry({
    id: 'memorial-msc-course',
    kind: 'application',
    name: 'MSc in Computer Science (course)',
    organisation: 'Memorial University',
    country: 'Canada',
    intake: 'Fall 2027',
    opensOn: null,
    deadline: '2027-03-15',
    amount: '$2,600 per semester, $15,600 in total',
    link: `${MEMORIAL}/computerscience/graduate-students/graduate-programs/msc-course-route/`,
    updatedAt: CHECKED_CANADA,
    documents: ['Transcript', 'Proof of degree', 'Résumé', 'Two references', 'IELTS Academic result'],
    info: [
      fact('study', 'What it is', '16 months and 10 courses, no thesis and no supervisor. There is a competitive paid work term.', `${MEMORIAL}/computerscience/graduate-students/graduate-programs/msc-course-route/`),
      fact('study', 'Another option', 'The Master of Artificial Intelligence takes 16 months and costs about $29,948 in total.', `${MEMORIAL}/computerscience/graduate-students/graduate-programs/master-of-ai/`),
      fact('timeline', '15 March 2027', 'Deadline for Fall 2027, with fewer seats.', `${MEMORIAL}/computerscience/graduate-students/info-for-applicants/`),
      fact('costs', 'Tuition', '$2,600 per semester, $15,600 in total.', `${MEMORIAL}/finance/graduate-student-tuition-and-fees/`),
      fact('costs', 'First year in all', 'About $30,000: $7,800 tuition for three semesters, plus about $22,200 for fees and living, worked out from Memorial\'s 2025–26 estimate for the thesis route.', `${MEMORIAL}/sgs/MinimumExpense.pdf`),
      fact('funding', 'Funding', 'None for the course route.', `${MEMORIAL}/computerscience/graduate-students/graduate-programs/msc-course-route/`),
      ...MEMORIAL_SHARED,
      ...CANADA
    ]
  }),
  entry({
    id: 'hildesheim-msc-data-analytics',
    kind: 'application',
    name: 'International Master in Data Analytics',
    organisation: 'University of Hildesheim',
    country: 'Germany',
    intake: 'Winter 2027/28',
    opensOn: '2027-04-01',
    deadline: '2027-06-30',
    amount: 'No tuition, €439.85 per semester',
    link: `${HILDESHEIM}/index_en.html`,
    updatedAt: CHECKED_GERMANY,
    documents: ['CV', 'School leaving certificate', 'Bachelor\'s certificate and transcript', 'English certificate', 'Motivation letter'],
    info: [
      fact('study', 'What it is', '2 years, 120 credits, taught in English. 65% methods, 10% an application area and 25% the master\'s thesis.', `${HILDESHEIM}/program_structure_en.html`),
      fact('courses', 'Core', 'Machine Learning, Modern Optimization Techniques, Planning and Optimal Control, and the lab Programming Machine Learning.', `${HILDESHEIM}/da-start-winter_en.html`),
      fact('courses', 'Projects and thesis', 'A two-part project (15 credits), three seminars and a master\'s thesis (30 credits).', `${HILDESHEIM}/da-start-winter_en.html`),
      fact('apply', 'Degree', 'A bachelor\'s in computer science, information technology, mathematics or a related field. Programming skills are essential.', `${HILDESHEIM}/index_en.html`),
      fact('apply', 'How applicants are ranked', 'Bachelor\'s grade 53%, related courses 35%, research 6% and work experience 6%.', `${HILDESHEIM}/faq_en.html`),
      fact('apply', 'English', 'IELTS band 6 or an equivalent certificate. A university letter confirming that the degree was taught in English is also accepted.', `${HILDESHEIM}/faq_en.html`),
      fact('apply', 'APS certificate', 'Needed only for degrees from China, Vietnam, Mongolia and India.', `${HILDESHEIM}/faq_en.html`),
      fact('timeline', '1 April 2027', 'The portal usually opens on this date each year. Places are given on a rolling basis, so apply early.', `${HILDESHEIM}/index_en.html`),
      fact('timeline', '30 June 2027', 'Yearly deadline for applicants from outside the EU.', `${HILDESHEIM}/index_en.html`),
      fact('timeline', '1 October 2027', 'The semester starts. Lectures begin in the second week of October.', `${HILDESHEIM}/index_en.html`),
      fact('costs', 'Fees', 'No tuition fees. The semester fee is €439.85.', `${HILDESHEIM}/index_en.html`),
      fact('costs', 'Living', 'About €1,000 a month.', `${HILDESHEIM}/faq_en.html`),
      fact('costs', 'First year in all', 'About €12,880: two semester fees and 12 months of living.', `${HILDESHEIM}/faq_en.html`),
      fact('funding', 'From the university', 'No scholarships or teaching assistant posts are offered at the moment.', `${HILDESHEIM}/faq_en.html`),
      fact('professors', 'Lars Schmidt-Thieme', 'Director of the program.', 'https://www.ismll.uni-hildesheim.de/personen/index_en.html'),
      fact('professors', 'Tom Hanika', 'Professor at the Information Systems and Machine Learning Lab.', 'https://www.ismll.uni-hildesheim.de/personen/index_en.html'),
      fact('visa', 'Blocked account', '€11,904 for the first year. Not checked on an official page yet, so confirm it before you open one.'),
      fact('living', 'Student halls', 'There are several halls in Hildesheim. Pre-register online for a room.', 'http://www.stw-on.de/en/hildesheim/wohnen/online-antrag')
    ]
  }),
  entry({
    id: 'curtin-master-of-computing',
    kind: 'application',
    name: 'Master of Computing',
    organisation: 'Curtin University',
    country: 'Australia',
    intake: 'Semester 2, 2027',
    opensOn: null,
    deadline: '2027-05-10',
    amount: 'A$42,980 for year 1, A$85,960 in total',
    link: `${CURTIN_COMPUTING}?segment=int`,
    updatedAt: CHECKED_AUSTRALIA,
    documents: ['Certified copies of qualifications', 'English test result', 'Passport photo page'],
    info: [
      fact('study', 'What it is', '2 years of coursework on campus in Perth, starting in Semester 1 or 2. Majors are Artificial Intelligence, Computer Science and Cyber Security.', CURTIN_COMPUTING),
      fact('study', 'Another option', 'The Master of Artificial Intelligence takes 1 year and costs A$41,808 in total. It needs a 4-year degree in IT, computational science or engineering, or a 3-year one plus 2 years of related work.', `${CURTIN}/study/offering/course-pg-master-of-artificial-intelligence--mc-aintl/?segment=int`),
      fact('courses', 'Computer Science major: AI', 'COMP6013 Explainable Approaches to Machine Learning, COMP6009 Search and Logic Approaches in Machine Learning, COMP6018 Advanced Problems in Computer Science.', CURTIN_UNITS),
      fact('courses', 'Computer Science major: software and cloud', 'COMP6017 Cloud Ops, ISEC6000 Secure DevOps, COMP6006 Web Application Frameworks, ISAD5004 Introduction to Software Engineering.', CURTIN_UNITS),
      fact('apply', 'Degree', 'A bachelor\'s in information technology, computer science or engineering. The page gives no minimum grade.', CURTIN_COMPUTING),
      fact('apply', 'English', 'IELTS Academic 6.0 overall and in every part.', CURTIN_COMPUTING),
      fact('apply', 'Where to apply', 'Directly or through a registered agent, depending on your country.', `${CURTIN}/study/applying/international/applying-via-curtin/`),
      fact('timeline', '10 May 2027', 'Deadline for Semester 2 for applicants from Curtin\'s 10-week list, which includes Bangladesh. Other countries have until 21 June. Both are counted back from the start date.', `${CURTIN}/study/applying/application-deadlines/?segment=int`),
      fact('timeline', '19 July 2027', 'Semester 2 starts. Orientation is the week before.', `${CURTIN}/students/essentials/academic-calendar/`),
      fact('costs', 'Tuition', 'A$42,980 for the first year and A$85,960 in total (2027, indicative). Fees may rise each year.', `${CURTIN_COMPUTING}?segment=int`),
      fact('costs', 'First year in all', 'About A$72,690: A$42,980 tuition and A$29,710 for living, the visa figure. Health cover and flights are extra. A 20% Global Merit Scholarship would save A$8,596.', `${CURTIN_COMPUTING}?segment=int`),
      fact('costs', 'First week', 'Curtin suggests at least A$800 on arrival and another A$2,500 for the bond and two weeks\' rent.', `${CURTIN}/study/campus-life/living-australia/budget-planning/`),
      fact('funding', 'Global Merit Scholarship', '20% off tuition for the whole course, for distinction-level grades. Open until 1 October 2027.', 'https://scholarships.curtin.edu.au/Scholarship/?id=7986'),
      fact('funding', 'Global Future Leaders Scholarship', 'A$10,000 off tuition, for credit-level grades. Open until 1 October 2027.', 'https://scholarships.curtin.edu.au/Scholarship/?id=7987'),
      fact('funding', 'John Curtin Global Excellence Scholarship', '40% off tuition for the whole course, for an average of 95% or equivalent.', 'https://scholarships.curtin.edu.au/Scholarship/?id=7985'),
      fact('professors', 'Qilin Li', 'Machine learning for infrastructure, graph neural networks, digital twins, agentic AI.', 'https://profiles.curtin.edu.au/24369-qilin-li'),
      fact('professors', 'Changbeom Shim', 'Computer vision, machine learning, data science, robotics.', 'https://profiles.curtin.edu.au/28794-changbeom-shim'),
      fact('living', 'On campus', 'Several residences in Perth, with utilities and a gym included in the rent. Prices are on the booking sites.', `${CURTIN}/study/campus-life/accommodation/`),
      ...AUSTRALIA
    ]
  }),
  entry({
    id: 'wollongong-master-of-computer-science',
    kind: 'application',
    name: 'Master of Computer Science',
    organisation: 'University of Wollongong',
    country: 'Australia',
    intake: 'Spring 2027 (July)',
    opensOn: null,
    deadline: null,
    amount: 'A$22,728 per session, A$90,912 in total',
    link: UOW_COMPUTER_SCIENCE,
    updatedAt: CHECKED_AUSTRALIA,
    documents: ['Academic transcripts', 'English test result', 'Passport'],
    info: [
      fact('study', 'What it is', '2 years and 96 credit points on campus, with a team project. Accredited by the Australian Computer Society.', UOW_COMPUTER_SCIENCE),
      fact('study', 'Specialisations', 'Machine Learning and Big Data, Software Engineering, Cyber Security, Network and Information Security.', UOW_COMPUTER_SCIENCE),
      fact('study', 'Another option', 'The Master of Computing takes 1.5 years and costs A$68,184 in total, with Applied Artificial Intelligence or Data Analytics.', `${UOW}/study/courses/master-of-computing/`),
      fact('courses', 'Core', 'CSIT881 Programming and Data Structures, CSIT882 Data Management Systems, CSIT883 System Analysis and Project Management, CSIT884 Web Development, CSIT985 Strategic Network Design, CSIT988 Security, Ethics and Professionalism, CSIT998 Capstone Project.', UOW_HANDBOOK),
      fact('courses', 'AI and data', 'CSCI933 Machine Learning Algorithms and Applications, CSCI935 Computer Vision Algorithms and Systems, CSCI946 Big Data Analytics, INFO911 Data Mining and Knowledge Discovery.', UOW_HANDBOOK),
      fact('courses', 'Software and cloud', 'CSIT977 Enterprise Cloud Development, CSCI927 Service-Oriented Software Engineering, CSCI926 Software Testing and Analysis.', UOW_HANDBOOK),
      fact('apply', 'Grades', 'A recognised bachelor\'s in any area with an average equal to 60%.', UOW_COMPUTER_SCIENCE),
      fact('apply', 'English', 'IELTS Academic 6.5 overall and 6.0 in every part.', UOW_COMPUTER_SCIENCE),
      fact('timeline', 'By 26 March 2027', 'No fixed deadline was found for international students. The university recommends applying at least 4 months before the session, which gives this date.', `${UOW}/study/international/apply/`),
      fact('timeline', '26 July 2027', 'Spring session starts. The Autumn session starts on 1 March 2027.', UOW_COMPUTER_SCIENCE),
      fact('costs', 'Tuition', 'A$22,728 per session and A$90,912 in total (2027, indicative). Fees are reviewed each year.', UOW_COMPUTER_SCIENCE),
      fact('costs', 'First year in all', 'About A$75,170: A$45,456 tuition for two sessions and A$29,710 for living, the visa figure. Health cover and flights are extra. The 20% Country Scholarship would save A$9,091.', UOW_COMPUTER_SCIENCE),
      fact('funding', 'Country Scholarship', '20% off tuition for the whole course. Bangladesh is on the list, and it is given automatically with an offer.', `${UOW}/study/scholarships/international/country-scholarship/`),
      fact('funding', 'Postgraduate Academic Excellence Scholarship', '30% off tuition for an average of 85% or equivalent. It cannot be combined with another discount.', `${UOW}/study/scholarships/international/postgraduate-academic-excellence-scholarship/`),
      fact('funding', 'Future Leaders Scholarship', '100% off tuition, with limited places. Applications were closed in December 2026.', `${UOW}/study/scholarships/international/uow-future-leaders-scholarship/`),
      fact('professors', 'Lei Wang', 'Machine learning, pattern recognition, computer vision.', 'https://scholars.uow.edu.au/lei-wang'),
      fact('professors', 'Hoa Khanh Dam', 'Software engineering and AI.', 'https://scholars.uow.edu.au/hoa-khanh-dam'),
      fact('professors', 'Jun Shen', 'Software engineering, cloud and Internet of Things, data science.', 'https://scholars.uow.edu.au/jun-shen'),
      fact('professors', 'Fenghui Ren', 'Autonomous agents, planning, knowledge representation.', 'https://scholars.uow.edu.au/fenghui-ren'),
      fact('professors', 'Willy Susilo', 'Cybersecurity and cryptography.', 'https://scholars.uow.edu.au/willy-susilo'),
      fact('professors', 'Joonsang Baek', 'Cryptography, data and network security.', 'https://scholars.uow.edu.au/joonsang-baek'),
      fact('living', 'On campus', 'About A$315 to A$578 a week in 2027, plus a A$35 application fee and other one-off fees.', `${UOW}/study/accommodation/live-on-campus/fees/`),
      ...AUSTRALIA
    ]
  }),
  entry({
    id: 'sweden-masters-application',
    kind: 'application',
    name: 'Master\'s programs in Sweden (one application)',
    organisation: 'University Admissions',
    country: 'Sweden',
    intake: 'Autumn 2027',
    opensOn: '2026-10-16',
    deadline: '2027-01-15',
    amount: 'SEK 900 to apply; tuition differs by program',
    link: `${ADMISSIONS_SWEDEN}/`,
    updatedAt: CHECKED_SWEDEN,
    documents: ['Choose up to 4 programs from the SI list', 'Apply by 15 January', 'Pay SEK 900 by 1 February', 'Bachelor\'s certificate and transcript', 'English test result', 'Passport'],
    info: [
      fact('study', 'What it is', 'One online application covers every Swedish university. You must do this first to be able to get the SI scholarship.', `${ADMISSIONS_SWEDEN}/`),
      ...SWEDEN.programs,
      fact('apply', 'Number of programs', 'Up to 4, in order of preference. A guide to the SI scholarship says so; confirm it in the application.', `${ADMISSIONS_SWEDEN}/`),
      fact('apply', 'Requirements', 'Each program sets its own entry and English requirements, so read its page.', `${ADMISSIONS_SWEDEN}/`),
      fact('timeline', '15 January 2027', 'Applications close.', ADMISSIONS_DATES),
      fact('timeline', '1 February 2027', 'Last day for the documents and the fee to arrive.', ADMISSIONS_DATES),
      fact('timeline', '1 April 2027', 'Results.', ADMISSIONS_DATES),
      fact('timeline', 'If you miss it', 'A second round runs from 15 March to 15 April 2027 for some programs, but it is too late for the SI scholarship.', ADMISSIONS_DATES),
      fact('costs', 'Application fee', 'SEK 900 for applicants from outside the EU. It cannot be waived.', ADMISSIONS_FEE),
      fact('costs', 'Tuition', 'Set by each program and shown on its page. The SI scholarship pays all of it.', `${ADMISSIONS_SWEDEN}/`),
      fact('costs', 'First year in all', 'At least SEK 127,872 for 12 months of living, by the 2026 permit rule, plus the tuition of the program.', SWEDEN.permitLink),
      fact('funding', 'SI scholarship', 'Tuition, SEK 12,000 a month and a travel grant. See the Scholarships tab.', SWEDEN.scholarshipLink),
      ...SWEDEN.moving
    ]
  })
];
