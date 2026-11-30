/**
 * Portfolio content for the Data Analyst & Researcher portfolio.
 *
 * This file is the local fallback. When Supabase is configured in config.js,
 * the same JSON shape is loaded from the `portfolio_documents` table instead
 * (see supabase/schema.sql and supabase/seed.sql).
 *
 * Period format: 'YYYY' or 'YYYY-MM'. Use end: null for "present".
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Nafi Ahmed',
    title: 'Data Analyst · AWS Cloud Engineer · Applied ML Researcher',
    headline: 'I turn messy real-world data into peer-reviewed ML models, serverless AWS pipelines, and decision-ready analytics.',
    location: 'Dhaka, Bangladesh',
    email: 'nafiahmed318@gmail.com',
    phone: '+8801760887297',
    availability: 'Open to PhD / Research MSc, Data Analytics & Cloud Engineering Roles',
    resumeUrl: '../src/assets/PDF/Nafi_Ahmed_Resume.pdf',
    links: [
      { label: 'GitHub', url: 'https://github.com/Nafi62742' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/racer007' },
      { label: 'Engineering Portfolio', url: 'https://nafi-ahmed.vercel.app' }
    ]
  },

  summary: [
    'I am a Data Analyst, AWS Cloud Engineer, and published Applied ML Researcher working at the intersection of deep learning, statistical forecasting, and production cloud architecture. My peer-reviewed publications span YOLOv8-based food recognition and calorie estimation, CNN biometric prediction from facial imagery, and 44-year hybrid time-series drought forecasting.',
    'At XORGeek, I have served as a core engineer behind 6+ live client platforms — building AWS serverless backends (Lambda, API Gateway, S3, DynamoDB, SQS, SNS, CloudFront, Route53, EC2), automated GitHub + AWS CodeBuild deployment pipelines, real-time GPS telemetry with a 3-layer spatio-temporal anomaly detection engine (RunMate Club), and operational reporting dashboards.'
  ],

  interests: [
    'AWS serverless data pipelines, CI/CD & cloud architecture',
    'Computer vision & object detection (YOLOv8, CNNs)',
    'Time-series forecasting & hybrid statistical/DL models',
    'Real-time telemetry & spatio-temporal anomaly detection',
    'SQL / PL-SQL modeling, Power BI & Tableau analytics'
  ],

  education: [
    {
      school: 'Ahsanullah University of Science and Technology (AUST), Dhaka',
      degree: 'B.Sc. in Computer Science and Engineering',
      start: '2018',
      end: '2023-06',
      detail: 'CGPA 3.208 / 4.00 · Second Class Upper Division · Graduated 13 June 2023'
    }
  ],

  credentials: [
    { label: 'IELTS Academic', value: '7.0 overall' },
    { label: 'Publications', value: '3 peer-reviewed papers (IEEE, JSTR, Research in Ecology)' },
    { label: 'Core Focus', value: 'Applied ML, Computer Vision, Cloud Data Systems & BI' }
  ],

  experience: [
    {
      org: 'XORGeek',
      role: 'Software Developer',
      kind: 'fulltime',
      location: 'Dhaka, Bangladesh',
      start: '2023-08',
      end: null,
      bullets: [
        'Core engineer behind 6+ live client platforms (RunMate Club, Koyama Shokai, Pet Auction App, KEIAI Order App, Izumi, Ginsen) spanning web, mobile, and AWS cloud backends.',
        'Engineered RunMate Club real-time telemetry: resilient background GPS capture, sub-second live leaderboards via Firebase RTDB, and a 3-layer anti-cheat engine analyzing spatio-temporal movement streams for anomalies.',
        'Designed high-throughput REST APIs, dynamic JSON ingestion pipelines, and optimized SQL/NoSQL schemas (PostgreSQL, MySQL, AWS DynamoDB, Lambda, S3, SQS, SNS, API Gateway) to reduce query latency.',
        'Built 4-tier role-based access control (RBAC) and automated PDF operational reporting for Koyama Shokai hospital logistics.',
        'Automated frontend CI/CD with GitHub + AWS CodeBuild & CloudFront, configured custom domains/servers (Route53, EC2), and integrated AI engineering workflows (Claude, Copilot, Cursor) while expanding in Node.js, payment gateways, and PL/SQL.'
      ],
      tags: ['AWS', 'Python', 'PostgreSQL', 'MySQL', 'DynamoDB', 'PL/SQL', 'Firebase', 'Angular', 'Flutter', 'Docker']
    },
    {
      org: 'XORGeek',
      role: 'Software Development Intern',
      kind: 'internship',
      location: 'Dhaka, Bangladesh',
      start: '2023-06',
      end: '2023-07',
      bullets: [
        'Built modular Flutter mobile UI components and state-managed screens under senior engineering mentorship.',
        'Assisted in designing normalized MySQL schemas, query indexing strategies, and RESTful API integrations.'
      ],
      tags: ['Flutter', 'Dart', 'MySQL', 'Laravel', 'REST APIs']
    }
  ],

  publications: [
    {
      id: 'pub-jstr-food',
      title: 'Traditional Bengali Food Classification and Calorie Measurement Using Machine Learning',
      authors: 'Swapneel Biswas, Nafi Ahmed & Shykul Islam Siam',
      venue: 'Journal of Scientific and Technological Research (JSTR), Bangladesh Open University, Vol. 6, No. 1, pp. 103–113',
      year: 2024,
      type: 'Journal article',
      role: 'First publication · Undergraduate thesis',
      url: 'https://doi.org/10.59738/jstr.v6i1.24(103-113).xatj1460',
      finding: 'Applies YOLOv8 object detection and image segmentation on a custom dataset of traditional Bengali dishes to classify items and estimate calorie content directly from visual food inputs.',
      methodology: 'Constructed and annotated a culturally specific Bengali cuisine image dataset, trained and evaluated YOLOv8 detection and segmentation pipelines across varied lighting conditions, and mapped recognized food classes to nutritional calorie reference tables.',
      keywords: ['YOLOv8', 'Object Detection', 'Image Segmentation', 'Computer Vision', 'Dietary Assessment'],
      metrics: [
        { label: 'Pipeline tasks', display: 'Detection + Segmentation + Calorie Estimation' },
        { label: 'Dataset domain', display: 'Custom Traditional Bengali Cuisine Dataset' }
      ],
      bibtex: '@article{biswas2024bengali,\n  author  = {Biswas, Swapneel and Ahmed, Nafi and Siam, Shykul Islam},\n  title   = {Traditional Bengali Food Classification and Calorie Measurement Using Machine Learning},\n  journal = {Journal of Scientific and Technological Research (JSTR)},\n  volume  = {6},\n  number  = {1},\n  pages   = {103--113},\n  year    = {2024},\n  doi     = {10.59738/jstr.v6i1.24(103-113).xatj1460}\n}'
    },
    {
      id: 'pub-ieee-bmr',
      title: 'A Deep Learning Approach to Analyze the Relationship Between Gender, Height, Weight, and Basal Metabolic Rate from Face Images',
      authors: 'Shykul Islam Siam, S. A. H. Chowdhury, Nafi Ahmed & Swapneel Biswas',
      venue: '2024 IEEE International Conference on Power, Electrical, Electronics and Industrial Applications (PEEIACON), Rajshahi, Bangladesh',
      year: 2024,
      type: 'IEEE conference paper',
      role: 'Co-author',
      url: 'https://ieeexplore.ieee.org/document/10800058',
      finding: 'Introduces a custom multi-output CNN that predicts gender, height, and weight simultaneously from facial photos and derives Basal Metabolic Rate (BMR) from those physiological estimates — outperforming direct BMR regression baselines.',
      methodology: 'Applied rigorous preprocessing (cleaning, cropping, resizing, augmentation, stratified splitting) across two facial biometric datasets, training a 3-output CNN architecture compared against benchmark models on BMR prediction accuracy.',
      keywords: ['Deep Learning', 'CNN', 'Facial Biometrics', 'BMR Prediction', 'Computer Vision'],
      metrics: [
        { label: 'Accuracy on Face-ete dataset', value: 98.5, suffix: '%', bar: true },
        { label: 'Accuracy on secondary benchmark dataset', value: 88.29, suffix: '%', bar: true },
        { label: 'Relative BMR improvement over runner-up', display: '2.19% & 4.28% relative gain' }
      ],
      bibtex: '@inproceedings{siam2024bmr,\n  author    = {Siam, Shykul Islam and Chowdhury, S. A. H. and Ahmed, Nafi and Biswas, Swapneel},\n  title     = {A Deep Learning Approach to Analyze the Relationship Between Gender, Height, Weight, and Basal Metabolic Rate from Face Images},\n  booktitle = {2024 IEEE International Conference on Power, Electrical, Electronics and Industrial Applications (PEEIACON)},\n  year      = {2024},\n  url       = {https://ieeexplore.ieee.org/document/10800058}\n}'
    },
    {
      id: 'pub-ecology-drought',
      title: 'Drought Forecast Using Traditional and Custom Models for Dhaka, Bangladesh',
      authors: 'Aunik Hasan Mridul, Tanumoy Bose, Swapneel Biswas, Nafi Ahmed, S. M. Hasan Kabir, Nebadeta Nath Tonney & Pooja Saha',
      venue: 'Research in Ecology, Bilingual Publishing Group, Vol. 7, Iss. 5 (December 2025)',
      year: 2025,
      month: 12,
      type: 'Journal article',
      role: 'Co-author',
      url: 'https://doi.org/10.30564/re.v7i5.10103',
      finding: 'Benchmarks statistical models (ARMA, ARIMA, Holt-Winters), Random Forest, and custom hybrids on 44 years of daily Standardized Precipitation Index (SPI) data. The hybrid Holt-Winters + LSTM achieved the lowest MAE and RMSE.',
      methodology: 'Analyzed daily Dhaka Division precipitation records spanning January 1981 to March 2025, engineered SPI drought indicators, and ran head-to-head MAE/RMSE error evaluations across standalone and hybrid statistical + deep learning forecasters.',
      keywords: ['Time-Series Forecasting', 'Holt-Winters', 'LSTM', 'ARIMA', 'Random Forest', 'SPI Hydrology'],
      metrics: [
        { label: 'Historical time-series span', display: '44 years (Jan 1981 – Mar 2025)' },
        { label: 'Top-performing architecture', display: 'Hybrid Holt-Winters + LSTM (lowest MAE & RMSE)' }
      ],
      bibtex: '@article{mridul2025drought,\n  author  = {Mridul, Aunik Hasan and Bose, Tanumoy and Biswas, Swapneel and Ahmed, Nafi and Kabir, S. M. Hasan and Tonney, Nebadeta Nath and Saha, Pooja},\n  title   = {Drought Forecast Using Traditional and Custom Models for Dhaka, Bangladesh},\n  journal = {Research in Ecology},\n  volume  = {7},\n  number  = {5},\n  year    = {2025},\n  month   = {Dec},\n  doi     = {10.30564/re.v7i5.10103}\n}'
    }
  ],

  projects: [
    {
      name: 'RunMate Club',
      org: 'XORGeek',
      domain: 'Telemetry & Anomaly Detection',
      kind: 'Real-time telemetry',
      summary: 'Marathon tracking ecosystem with resilient background GPS logging, road-snapped route validation, live leaderboards via Firebase RTDB, SSLCommerz payments, and a 3-layer spatio-temporal anti-cheat engine.',
      dataImpact: 'Processes live coordinate streams to detect anomalous velocity and trajectory jumps in real time.',
      tech: ['Flutter', 'Dart', 'Firebase', 'GetX', 'SSLCommerz'],
      url: 'https://runmate.club/'
    },
    {
      name: 'Koyama Shokai',
      org: 'XORGeek',
      domain: 'Reporting & Cloud APIs',
      kind: 'Operations reporting',
      summary: 'Hospital linen and patient-item logistics SPA with 4-tier RBAC (Admin, Leader, Staff, Hospital Staff), recurring delivery schedules, automated PDF reporting, and AWS Serverless APIs + GitHub CodeBuild CI/CD.',
      dataImpact: 'Structured multi-tier healthcare service records with automated client PDF reporting and HttpOnly session auth.',
      tech: ['Angular', 'TypeScript', 'AWS', 'AWS CodeBuild', 'CloudFront', 'API Gateway', 'RxJS', 'REST APIs']
    },
    {
      name: 'Pet Auction App',
      org: 'XORGeek',
      domain: 'Streaming Data',
      kind: 'Streaming data',
      summary: 'Real-time bidding platform synchronizing live auction streams across Angular web and Flutter mobile clients on top of AWS and NoSQL data stores.',
      dataImpact: 'Low-latency concurrent bid synchronization across structured and unstructured auction records.',
      tech: ['Angular', 'Flutter', 'Dart', 'AWS', 'NoSQL', 'Firebase']
    },
    {
      name: 'Izumi Workflow Manager',
      org: 'XORGeek',
      domain: 'Analytics & Dashboards',
      kind: 'Dashboards',
      summary: 'Automotive operations platform aggregating multi-bay vehicle repair tracking, technician timelines, and parts workflows into real-time operational dashboards backed by Python and AWS DynamoDB.',
      dataImpact: 'Centralized service-bay KPI visibility and bottleneck tracking across vehicle repair lifecycles.',
      tech: ['Angular', 'TypeScript', 'Python', 'AWS', 'DynamoDB', 'REST APIs']
    },
    {
      name: 'Ginsen Form Engine',
      org: 'XORGeek',
      domain: 'Data Pipelines',
      kind: 'Data ingestion',
      summary: 'Dynamic enterprise form platform enabling user-defined schemas with Python ingestion pipelines storing flexible JSON submissions in AWS DynamoDB for fast querying and compliance reporting.',
      dataImpact: 'Schema-flexible JSON ingestion pipeline for high-variety organizational submissions.',
      tech: ['Python', 'AWS', 'DynamoDB', 'HTML5', 'REST APIs']
    },
    {
      name: 'KEIAI Order App',
      org: 'XORGeek',
      domain: 'Enterprise Systems',
      kind: 'Cross-platform app',
      summary: 'Cross-platform ordering and inventory tracking application built from a single Flutter codebase for a Japanese enterprise, backed by normalized MySQL schemas and REST APIs.',
      dataImpact: 'Unified catalog querying and real-time order state synchronization across web, Android, and iOS.',
      tech: ['Flutter', 'Dart', 'MySQL', 'REST APIs']
    },
    {
      name: 'Gram Stain Atlas',
      org: 'Personal',
      domain: 'Clinical Reference Data',
      kind: 'Reference app',
      summary: 'Offline-first clinical microbiology app published on Google Play and the Apple App Store (Japan), structuring 50+ bacterial species with microscopic imagery, clinical notes, and native audio in SQLite.',
      dataImpact: 'Zero-latency offline SQLite indexing of structured clinical taxonomy and microscopy slides.',
      tech: ['Flutter', 'Dart', 'SQLite']
    }
  ],

  skills: [
    { group: 'Machine Learning & Research', items: ['Python', 'PyTorch', 'YOLOv8', 'CNNs', 'Time-Series (ARIMA, Holt-Winters, LSTM)', 'Random Forest', 'Image Segmentation'] },
    { group: 'Data Analytics & BI', items: ['SQL', 'PL/SQL', 'PostgreSQL', 'MySQL', 'Power BI', 'Tableau', 'Excel', 'Data Cleaning & EDA'] },
    { group: 'Cloud & Data Engineering', items: ['AWS Lambda', 'AWS S3', 'DynamoDB', 'AWS EC2', 'AWS CodeBuild', 'CloudFront', 'API Gateway', 'SQS & SNS', 'Route53', 'Docker', 'CI/CD'] },
    { group: 'Application & AI Tooling', items: ['TypeScript', 'Angular', 'Flutter', 'Dart', 'Node.js', 'REST APIs', 'Firebase RTDB', 'Tailwind CSS', 'Claude', 'GitHub Copilot', 'Cursor'] }
  ],

  leadership: [
    { role: 'Program Organizer', org: 'AUST CSE Society', period: 'Jan 2022 – Jul 2022' },
    { role: 'General Member', org: 'AUST Innovation and Design Club', period: 'Jan 2019 – May 2022' }
  ]
};
