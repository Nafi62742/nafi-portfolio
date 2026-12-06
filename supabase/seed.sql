-- ============================================================================
-- Seed SQL for `public.portfolio_documents` (row id = 'main')
-- Run this in Supabase Dashboard -> SQL Editor AFTER running supabase/schema.sql
-- ============================================================================

insert into public.portfolio_documents (id, data)
values (
  'main',
  $portfolio${
  "profile": {
    "name": "Nafi Ahmed",
    "title": "Data Analyst · AWS Cloud Engineer · Applied ML Researcher",
    "location": "Dhaka, Bangladesh",
    "email": "nafiahmed318@gmail.com",
    "phone": "+8801760887297",
    "github": "https://github.com/Nafi62742",
    "linkedin": "https://www.linkedin.com/in/nafi327444/",
    "portfolio": "https://nafi-ahmed.vercel.app",
    "ielts": "7.0 overall"
  },
  "skillCategories": [
    {
      "key": "cat_cloud",
      "icon": "fa-cloud",
      "skills": ["AWS EC2", "AWS S3", "AWS Lambda", "AWS CodeBuild", "CloudFront", "API Gateway", "SQS", "SNS", "Route53", "Microsoft Fabric", "Docker", "CI/CD"]
    },
    {
      "key": "cat_backend",
      "icon": "fa-server",
      "skills": ["Node.js", "Python", "REST APIs", "SSLCommerz / Payments", "PHP", "Laravel"]
    },
    {
      "key": "cat_mobile",
      "icon": "fa-mobile-screen",
      "skills": ["Flutter", "Dart", "Firebase", "Android Dev", "iOS Dev", "FlutterFlow"]
    },
    {
      "key": "cat_frontend",
      "icon": "fa-layer-group",
      "skills": ["Angular", "RxJS", "TypeScript", "JavaScript", "Tailwind CSS", "SCSS/SASS", "HTML5"]
    },
    {
      "key": "cat_database",
      "icon": "fa-database",
      "skills": ["MySQL", "PostgreSQL", "DynamoDB", "Firebase RTDB", "NoSQL", "PL/SQL", "SQL"]
    },
    {
      "key": "cat_tools",
      "icon": "fa-screwdriver-wrench",
      "skills": ["PyTorch", "YOLOv8", "Claude", "GitHub Copilot", "Cursor", "Power Automate", "Git", "GitHub", "Postman", "Jira", "VS Code", "Tableau", "Power BI"]
    }
  ],
  "experiences": [
    {
      "company": "XORGeek",
      "location": "Dhaka, Bangladesh",
      "role": "Software Developer",
      "type": "fulltime",
      "startDate": "Aug 2023",
      "endDate": null,
      "bullets": [
        "Core engineer behind 6 live production systems (RunMate Club, Koyama Shokai, Pet Auction App, KEIAI Order App, Izumi, Ginsen), architecting responsive Angular SPAs and cross-platform Flutter mobile apps.",
        "Engineered and deployed serverless cloud architectures on AWS (Lambda, API Gateway, S3, CloudFront, DynamoDB, EC2, SQS, SNS, Route53, CodeBuild) with secure CI/CD and HttpOnly session authentication.",
        "Structured and optimized relational SQL (MySQL, PostgreSQL) schemas and NoSQL (DynamoDB, Firebase RTDB) models, significantly reducing data retrieval latency and improving API throughput.",
        "Designed high-throughput REST APIs and real-time data ingestion pipelines handling live race GPS telemetry, interactive auction bidding streams, and dynamic order workflows.",
        "Implemented strict 4-tier Role-Based Access Control (RBAC) with custom Angular route guards, action-level permission matrices, and automated PDF export pipelines."
      ],
      "tech": ["Angular", "TypeScript", "Flutter", "Dart", "AWS (Lambda, S3, DynamoDB, CodeBuild)", "Firebase", "MySQL", "PostgreSQL", "RxJS", "REST APIs"]
    },
    {
      "company": "XORGeek",
      "location": "Dhaka, Bangladesh",
      "role": "Software Development Intern",
      "type": "internship",
      "startDate": "Jun 2023",
      "endDate": "Jul 2023",
      "bullets": [
        "Developed modular mobile UI components and state-managed screens using Flutter and Dart under senior engineering mentorship.",
        "Assisted in designing normalized MySQL database schemas, indexing strategies, and structuring RESTful API integration points.",
        "Participated in agile sprints, code reviews, and hands-on mobile-to-backend application architecture workflows."
      ],
      "tech": ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST APIs"]
    }
  ],
  "publications": [
    {
      "title": "Traditional Bengali Food Classification and Calorie Measurement Using Machine Learning",
      "venue": "Journal of Scientific and Technological Research (JSTR), Bangladesh Open University (BOU) — Vol. 6, No. 1 (2024), pp. 103–113",
      "year": "2024",
      "authors": "Swapneel Biswas, Nafi Ahmed & Shykul Islam Siam",
      "abstract": "Applies machine learning techniques including YOLOv8 object detection and image segmentation to classify traditional Bengali dishes and automatically estimate calorie values from visual food inputs.",
      "keywords": ["Machine Learning", "YOLOv8", "Object Detection", "Image Segmentation", "Dietary Assessment"],
      "link": "https://doi.org/10.59738/jstr.v6i1.24(103-113).xatj1460",
      "bibtex": "@article{biswas2024bengali,\n  author  = {Biswas, Swapneel and Ahmed, Nafi and Siam, Shykul Islam},\n  title   = {Traditional Bengali Food Classification and Calorie Measurement Using Machine Learning},\n  journal = {Journal of Scientific and Technological Research (JSTR)},\n  volume  = {6},\n  number  = {1},\n  pages   = {103--113},\n  year    = {2024},\n  doi     = {10.59738/jstr.v6i1.24(103-113).xatj1460}\n}"
    },
    {
      "title": "A Deep Learning Approach to Analyze the Relationship Between Gender, Height, Weight, and Basal Metabolic Rate from Face Images",
      "venue": "2024 IEEE International Conference on Power, Electrical, Electronics and Industrial Applications (PEEIACON) — Rajshahi, Bangladesh",
      "year": "2024",
      "authors": "Shykul Islam Siam, S. A. H. Chowdhury, Nafi Ahmed & Swapneel Biswas",
      "abstract": "Introduces a novel CNN model for facial attribute estimation that predicts gender, height, weight, and Basal Metabolic Rate (BMR) from face images, achieving 98.50% accuracy on the Face-ete dataset and 88.29% on a secondary dataset.",
      "keywords": ["Deep Learning", "CNN", "Basal Metabolic Rate", "Facial Attribute Estimation", "Computer Vision"],
      "link": "https://ieeexplore.ieee.org/document/10800058",
      "bibtex": "@inproceedings{siam2024bmr,\n  author    = {Siam, Shykul Islam and Chowdhury, S. A. H. and Ahmed, Nafi and Biswas, Swapneel},\n  title     = {A Deep Learning Approach to Analyze the Relationship Between Gender, Height, Weight, and Basal Metabolic Rate from Face Images},\n  booktitle = {2024 IEEE International Conference on Power, Electrical, Electronics and Industrial Applications (PEEIACON)},\n  year      = {2024},\n  url       = {https://ieeexplore.ieee.org/document/10800058}\n}"
    },
    {
      "title": "Drought Forecast Using Traditional and Custom Models for Dhaka, Bangladesh",
      "venue": "Research in Ecology — Bilingual Publishing Group, Vol. 7, Iss. 5 (December 2025)",
      "year": "2025",
      "authors": "Aunik Hasan Mridul, Tanumoy Bose, Swapneel Biswas, Nafi Ahmed, S. M. Hasan Kabir, Nebadeta Nath Tonney & Pooja Saha",
      "abstract": "Presents a hybrid drought forecasting model combining ARMA, Holt-Winters, ARIMA, Random Forest, and LSTM for Dhaka Division, Bangladesh, using SPI-based daily precipitation data spanning January 1981 to March 2025.",
      "keywords": ["Drought Forecasting", "ARIMA", "Holt-Winters", "Random Forest", "LSTM", "SPI"],
      "link": "https://doi.org/10.30564/re.v7i5.10103",
      "bibtex": "@article{mridul2025drought,\n  author  = {Mridul, Aunik Hasan and Bose, Tanumoy and Biswas, Swapneel and Ahmed, Nafi and Kabir, S. M. Hasan and Tonney, Nebadeta Nath and Saha, Pooja},\n  title   = {Drought Forecast Using Traditional and Custom Models for Dhaka, Bangladesh},\n  journal = {Research in Ecology},\n  volume  = {7},\n  number  = {5},\n  year    = {2025},\n  month   = {Dec},\n  doi     = {10.30564/re.v7i5.10103}\n}"
    }
  ],
  "projects": [
    {
      "name": "RunMate Club",
      "company": "XORGeek",
      "category": "office",
      "type": "Mobile & Web App",
      "description": "Real-time GPS marathon tracking, running groups, live race leaderboards, 3-layer anti-cheat engine, SSLCommerz payments, and organizer admin.",
      "tech": ["Flutter", "Dart", "Firebase RTDB", "Cloud Functions", "GetX", "SSLCommerz"],
      "link": "https://runmate.club/"
    },
    {
      "name": "Koyama Shokai",
      "company": "XORGeek",
      "category": "office",
      "type": "Enterprise SPA",
      "description": "Hospital linen & patient-item delivery management SPA with 4-tier RBAC, AWS Serverless REST API, automated PDF reports, and GitHub + AWS CodeBuild CI/CD.",
      "tech": ["Angular", "TypeScript", "Tailwind CSS", "RxJS", "AWS Lambda", "AWS S3", "CloudFront", "AWS CodeBuild", "REST APIs"]
    },
    {
      "name": "Pet Auction App",
      "company": "XORGeek",
      "category": "office",
      "type": "Mobile & Web App",
      "description": "Real-time pet auction platform with synchronized live bidding streams backed by AWS and NoSQL.",
      "tech": ["Angular", "Flutter", "Dart", "AWS", "NoSQL", "Firebase"]
    },
    {
      "name": "KEIAI Order App",
      "company": "XORGeek",
      "category": "office",
      "type": "Cross-Platform App",
      "description": "Cross-platform commercial ordering and tracking application built for a Japanese enterprise.",
      "tech": ["Flutter", "Dart", "MySQL", "REST APIs"]
    },
    {
      "name": "Izumi",
      "company": "XORGeek",
      "category": "office",
      "type": "Enterprise Web Platform",
      "description": "Automotive repair tracking and operational dashboard platform built with Angular, Python, and AWS DynamoDB.",
      "tech": ["Angular", "Python", "AWS DynamoDB"]
    },
    {
      "name": "Ginsen",
      "company": "XORGeek",
      "category": "office",
      "type": "Data Ingestion Platform",
      "description": "Dynamic enterprise form management and Python + AWS DynamoDB JSON ingestion pipeline.",
      "tech": ["HTML5", "Python", "AWS DynamoDB"]
    },
    {
      "name": "Gram Stain Atlas",
      "company": "Personal",
      "category": "personal",
      "type": "Mobile App",
      "description": "Offline clinical microbiology reference app published on Google Play and Apple App Store (Japan).",
      "tech": ["Flutter", "Dart", "SQLite"]
    }
  ],
  "education": [
    {
      "institution": "Ahsanullah University of Science and Technology (AUST)",
      "location": "Dhaka, Bangladesh",
      "degree": "B.Sc. in Computer Science and Engineering",
      "period": "2018 – 2023",
      "gpa": "3.208 / 4.00"
    }
  ]
}$portfolio$::jsonb
)
on conflict (id) do update
  set data = excluded.data,
      updated_at = now();
