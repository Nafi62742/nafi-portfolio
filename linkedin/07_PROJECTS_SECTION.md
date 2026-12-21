# LinkedIn Projects Section: Copy-Paste Entries

All 17 portfolio projects, plus the portfolio site itself. Facts come from `src/app/services/portfolio.service.ts`.

**How to add one:** Profile → **Add profile section** → **Recommended** → **Add projects**. After the first one, use the **+** on the Projects section.

**Fields:** Project name · Description (plain text, 2,000 characters max) · Skills (up to 5) · Media (links or images) · Currently working · Start / End date · Contributors (only your connections) · Associated with.

**Dates:** fill in your real months, or leave them blank. LinkedIn generally lists projects newest first.

**Screenshots** live in `src/assets/images/projects/<folder>/` (RunMate: `src/assets/images/runmate/`). Before uploading screenshots of client work, check that the client allows it.

---

## Client work at XORGeek

### 1. RunMate Club

- **Name:** `RunMate Club – Marathon Tracking & Race Platform`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Flutter · Dart · Firebase · GetX · Mobile Application Development
- **Media:** `https://runmate.club/` · `https://play.google.com/store/apps/details?id=com.xorgeek.runmate` · screenshots in `images/runmate/` (6)
- **Contributors:** Masum Reza, Razin Sufian, Kawsar Ahmed, Mohammad Abir Hassan Sarker

```
Marathon tracking and race management platform for iOS, Android and a web admin, built at XORGeek with Nymph Solution. I worked on it as a Core Developer.

• Background GPS tracking that keeps running when phone battery savers try to stop it, with road-snapped routes, auto-pause and voice coaching every kilometre
• 3-layer anti-cheat (speed filters, teleport detection, gap handling) feeding region-based leaderboards
• Official races and virtual run challenges with KML routes, live race maps and automated completion certificates
• SSLCommerz multi-merchant payments and an organizer admin hub
• Running clubs with QR invites and social feeds, in English, Bengali and Japanese

Tech: Flutter, Dart, GetX, Firebase Realtime Database, Cloud Functions, SSLCommerz
```

### 2. XorOne

- **Name:** `XorOne – Employee HR & Attendance App`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Flutter · Dart · Riverpod · REST APIs · Firebase Cloud Messaging · Mobile Application Development
- **Media:** the Play Store link from the portfolio project page · screenshots in `xorone/` (7)

```
Employee self-service HR app for companies on the XorOne HRM platform, live on Google Play. I built the Flutter app almost entirely on my own, from architecture to Play Store release.

• GPS-verified check-in and check-out with optional Face ID / fingerprint, a live shift timer, attendance calendar, weekly roster and holidays
• Leave requests with attachments, client-site visits with location and site photos, payslips as PDF and salary advances
• Admin and HR approvals for attendance, leave, corrections, overtime and visits, plus company notices with push notifications
• Multi-company sign-in, on-device shift and break reminders, and 5 languages including Arabic right-to-left
• 38 test files, including contract tests against the API specification

Tech: Flutter, Dart, Riverpod, REST API, Firebase Cloud Messaging, Geolocator
```

### 3. Koyama Shokai

- **Name:** `Koyama Shokai – Hospital Delivery Management System`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Angular · TypeScript · RxJS · AWS Lambda · Role-Based Access Control (RBAC)
- **Media:** none. The only link is a staging site behind a login.

```
Delivery request system for a Japanese company that supplies linen and patient items to hospitals. Hospitals subscribe to recurring service plans and add-on items, and staff schedule deliveries to patients by room or ward.

• Angular 21 web app with standalone components, OnPush change detection and strict TypeScript
• 4-tier role-based access control (Admin, Leader, Staff, Hospital Staff) with route guards and action-level permissions
• Connected to a REST API on AWS API Gateway and Lambda, with secure HttpOnly cookie sessions
• PDF billing and distribution reports generated in the browser
• Fully Japanese user interface

Tech: Angular, TypeScript, RxJS, Tailwind CSS, AWS (Lambda, API Gateway, S3, CloudFront)
```

### 4. Pet Auction Platform

- **Name:** `Pet Auction Platform – Web & Mobile Live Bidding`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Angular · Flutter · Python · Amazon DynamoDB · Amazon Web Services (AWS)
- **Media:** `https://www.dogcatbirth-records.com/` · screenshots in `petapp/` (9)

```
Pet auction and adoption platform for a Japanese client, with a web app and a mobile app sharing one backend.

• Angular web app and Flutter mobile app (Android and iOS) with the same listing and bidding experience
• Live auctions with countdown timers, reserve prices and bid notifications
• Listings with photos, user accounts and auction history
• Python REST APIs on AWS, with data in DynamoDB for fast, highly available reads

Tech: Angular, Flutter, Dart, Python, AWS DynamoDB
```

### 5. Gram Stain Atlas

- **Name:** `Gram Stain Atlas – Medical Microbiology App`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Flutter · Dart · SQLite · Mobile Application Development
- **Media:** the Play Store and App Store links from the portfolio project page · screenshots in `gramstain/` (6)
- ⚠️ The App Store listing dates from 2019, before you joined XORGeek. If you rebuilt or took over the app, start with "Rebuilt…" or "Maintained and extended…".

```
Mobile reference app for Gram staining, built for a Japanese medical institution and used by medical students and lab staff.

• Microscope slide photos, clinical explanations and audio pronunciations for 50+ bacteria
• Works fully offline with a local SQLite database, which matters in clinical settings
• One Flutter codebase for Android and iOS, published on Google Play and the App Store in Japan

Tech: Flutter, Dart, SQLite
```

### 6. KEIAI Order App

- **Name:** `KEIAI Order App – Product Ordering for Web & Mobile`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Flutter · Dart · REST APIs · Cross-Platform Development
- **Media:** `https://keiai-app.com/app/` · screenshots in `keiai/` (4)

```
Ordering app for KEIAI, a Japanese prosthetics and medical products company, built from one Flutter codebase for web, Android and iOS.

• Catalog search and order placement for a large, configurable product range
• Live order status, order history and user login, connected to the company's backend over REST APIs
• Web version deployed and in use, with mobile builds for Android and iOS

Tech: Flutter, Dart, REST APIs
```

### 7. Izumi

- **Name:** `Izumi – Car Repair & Delivery Management`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Angular · Python · Amazon DynamoDB · Dashboards
- **Media:** none (internal client system)

```
Internal operations platform for a Japanese car repair company, covering each repair job from intake to customer delivery.

• Tracks diagnosis, parts ordering, technician assignment and delivery scheduling
• Dashboards that combine data across service bays, so managers can spot bottlenecks and see completion rates
• Status timelines, service history logs and exportable reports

Tech: Angular, Python, AWS DynamoDB
```

### 8. Ginsen

- **Name:** `Ginsen – Dynamic Form Management System`
- **Associated with:** Software Developer, XORGeek
- **Skills:** HTML5 · Python · Amazon DynamoDB · Amazon Web Services (AWS)
- **Media:** none (internal client system)

```
Form management system for a Japanese organization. Admins design their own forms, staff fill them in, and submissions are processed and stored on AWS.

• Admin-defined form layouts built from dynamic HTML templates
• Conditional fields, multi-step forms and rich text input
• Python processing pipeline storing submissions in DynamoDB for fast lookup
• Used for workflows like incident reports, purchase requests and compliance checklists

Tech: HTML5, Python, AWS DynamoDB
```

### 9. Mamorun 99 (守るん99)

- **Name:** `Mamorun 99 – Family Health & X-ray Records App`
- **Associated with:** Software Developer, XORGeek
- **Skills:** Flutter · Dart · Mobile Application Development · iOS Development
- **Media:** the Play Store and App Store links from the portfolio project page · screenshots in `digimet/` (5)
- Your role was a smaller front-end contribution, so the bullets describe the app first and keep your part specific.

```
Medical app for DIGIMED, K.K. in Japan, live on Google Play and the App Store. Families keep health details, medication history and emergency contacts in one place, and patients can request and view their own X-ray (DICOM) images on their phone.

• Contributed to the Flutter front end as part of the XORGeek team
• Built the sign-out and automatic sign-out flow
• Fixed splash screen, iOS start-up and network issues, and upgraded the app to Flutter 3.44 with its iOS build fixes

Tech: Flutter, Dart, AWS Cognito, Firebase Cloud Messaging, GetX, Provider
```

### 10. Account Book (internship)

- **Name:** `Account Book – Personal Finance App`
- **Associated with:** Software Development Intern, XORGeek
- **Skills:** Flutter · Dart · Firebase · Cloud Firestore · Mobile Application Development
- **Media:** `https://github.com/Nafi62742/account_book` · banner in `account_book/.github/social-preview.png`

```
My first project as an intern at XORGeek, and the first app I designed end to end: a personal finance tracker in Flutter.

• Email and password sign-up and sign-in with Firebase Authentication
• Log income, spending and assets by category, amount and date
• Home screen with the running balance, plus a pie chart of spending by category
• User profiles stored in Cloud Firestore
• English and Japanese interface that follows the device language

Tech: Flutter, Dart, Firebase Auth, Cloud Firestore, GetX, Provider
```

---

## Personal and academic projects

If any of these were AUST course projects, set **Associated with** to your AUST education entry. If any were built at XORGeek, use the XORGeek role instead.

### 11. MELO

- **Name:** `MELO – Jewelry Shop & Admin Dashboard`
- **Skills:** TypeScript · Supabase · PostgreSQL · Tailwind CSS · E-Commerce
- **Media:** `https://melo-bd.vercel.app/` · `https://github.com/Nafi62742/melo` · screenshots in `melo/` (4)

```
Personal project: a bilingual (English and Bengali) online jewelry shop for Bangladesh, plus the admin dashboard that runs the business.

Shop
• Category filters, search, wishlist and shopping bag
• Cash on delivery and bKash payments verified by transaction ID, with order tracking

Admin dashboard (live on Supabase / PostgreSQL)
• Inventory CSV import and export that only applies changed rows
• Manual entry for orders that arrive through WhatsApp and Facebook
• Landed cost and profit per piece, converting purchase prices from RMB to BDT
• Stock and sold-out controls, payment number and homepage banner settings

Tech: TypeScript, Supabase, PostgreSQL, Tailwind CSS, Vercel
```

### 12. RemindLy

- **Name:** `RemindLy – Offline Reminder & Routine App`
- **Skills:** Flutter · Dart · SQLite · Mobile Application Development
- **Media:** `https://github.com/Nafi62742/reminder_app` · 2–3 phone screenshots (none in the repo yet)

```
Personal project: a reminder, daily routine and workout tracker that works fully offline. No accounts and no cloud; all data stays on the phone.

• Reminders with notifications that fire even when the app is closed
• Drag-and-drop daily routine checklists
• Workout logging with preset and custom templates
• Daily, weekly and monthly completion stats and reminder history
• JSON backup and restore, and automatic light / dark theme

Tech: Flutter, Dart, SQLite, local notifications
```

### 13. Pabo Kothay

- **Name:** `Pabo Kothay – Local Business Finder for Tourists`
- **Skills:** Android Development · Java · Firebase · Mobile Application Development
- **Media:** none available. Add screenshots if you still have the app.

```
Android app (the name is Bengali for "Where will I find it?") that helps tourists in Bangladesh find nearby small businesses, and helps those businesses advertise.

• Business owners register shops, restaurants and services with photos, descriptions and location
• Tourists browse a map and filter by category and distance
• Listings update instantly through Firebase Realtime Database
• Simple dashboard for owners to manage their listings

Tech: Java, Android SDK, Firebase Realtime Database
```

### 14. Nearest Area Finder

- **Name:** `Nearest Area Finder – Location Proximity App`
- **Skills:** Flutter · Dart · Algorithms · Geolocation
- **Media:** `https://github.com/Nafi62742/Nearest-Location`

```
Flutter app that takes a location and ranks a set of known places from nearest to farthest.

• Calculates distances with the Haversine formula, without relying on an external maps API
• Shows the results as a sorted card list with distance labels
• Built to explore Flutter's location features and compare approaches to proximity ranking

Tech: Flutter, Dart
```

### 15. Voice Record & Play

- **Name:** `Voice Record & Play – Android Audio Recorder`
- **Skills:** Android Development · Java · Android SDK
- **Media:** `https://github.com/Nafi62742/Voice-record-and-player`

```
Native Android app for recording, managing and playing back voice recordings, fully offline.

• Records audio with Android's MediaRecorder, with configurable encoding formats
• Plays recordings with MediaPlayer
• Saves recordings to local storage, with rename, delete and share options

Tech: Java, Android SDK
```

### 16. Get Fund

- **Name:** `Get Fund – Crowdfunding & Pitch Platform`
- **Skills:** C# · ASP.NET MVC · Microsoft SQL Server · Web Development
- **Media:** `https://github.com/Nafi62742/Getfund` · screenshot in `getfund/` (1)

```
Crowdfunding platform that connects early-stage founders with investors.

• Founders create campaign pages with goals, milestones and pitch videos
• Investors browse and filter campaigns by industry or stage and pledge toward them
• Funding progress bars and milestone notifications
• Built with the ASP.NET MVC pattern, on a normalized SQL Server schema for users, campaigns, pledges and transactions

Tech: C#, ASP.NET MVC, Microsoft SQL Server
```

### 17. Flour to Pastry

- **Name:** `Flour to Pastry – Online Bakery Shop`
- **Skills:** PHP · MySQL · HTML · CSS
- **Media:** front-end preview `https://flour2pastry.netlify.app/` · `https://github.com/Nafi62742/Flour_To_Pastry` · screenshots in `flourtopastry/` (6)

```
Online shop for a real bakery, covering the full flow from browsing to checkout.

• Responsive product catalog with categories and product pages
• User accounts, sessions and order placement in PHP
• MySQL database for the catalog, inventory, customers and orders
• Admin panel for managing products and incoming orders

Tech: PHP, MySQL, HTML, CSS
```

### 18. School Management System

- **Name:** `School Management System – Desktop Admin App`
- **Skills:** Java · Microsoft SQL Server · Database Design
- **Media:** `https://github.com/Nafi62742/School-Management-System` · screenshot in `schoolmanagementsystem/` (1)

```
Java desktop app for running a school, with separate views for admins, teachers and students.

• Admins manage enrollment, class assignments and staff records
• Teachers enter grades, take attendance and see their courses
• Students view their results, timetable and progress
• Normalized SQL Server schema for courses, enrollments, grades, attendance and staff

Tech: Java, Microsoft SQL Server
```

### 19. Reckless Seas

- **Name:** `Reckless Seas – C++ Boat Game`
- **Skills:** C++ · Game Development
- **Media:** `https://www.youtube.com/watch?v=BuX1QRPwhjU` · screenshot in `recklessseas/` (1)

```
Desktop boat game written from scratch in C++, with no game engine. It uses layered 2D sprites and parallax scaling to create a 3D sense of depth.

• Custom game loop with frame-rate-independent physics
• Sprite-based collision detection and an entity system for spawning and removing objects
• Steer through icebergs, debris and enemy boats while managing speed and hull damage

Tech: C++
```

---

## Optional

### 20. This portfolio

- **Name:** `Personal Portfolio – nafi-ahmed.vercel.app`
- **Skills:** Angular · TypeScript · HTML5 Canvas · Supabase · Web Performance
- **Media:** `https://nafi-ahmed.vercel.app/`
- **Currently working:** ticked

```
My portfolio site, designed and built from scratch in Angular 17 with standalone components and signals.

What's on it
• 19 projects with detail pages, screenshots and live store links: client work at XORGeek plus personal builds
• 3 peer-reviewed ML papers with abstracts, figures and one-click BibTeX citations
• A RunMate Club showcase with a phone mockup, autoplay feature slides and a fullscreen gallery
• A Workstation Lab that simulates airflow, case pressure and thermals for my PC builds, with stage-and-apply controls

How it's built
• Interactive 3D tech sphere and starfield drawn on plain 2D canvas, with no WebGL library. Geometry is precomputed and sprites are cached, and the animation pauses offscreen or when reduced motion is on, so it stays smooth on phones
• Light and dark themes with an animated circular theme switch
• All interface text in one typed translation file, ready for more languages
• Contact form that saves to Supabase and emails through Web3Forms in parallel
• Mobile-first layouts, screen-reader labels, strict TypeScript and linting on every change
• Deployed on Vercel

Tech: Angular, TypeScript, SCSS, Tailwind CSS, Canvas 2D, Supabase, Vercel
```

**Featured card version** (short):

```
I'm a Software Developer at XORGeek in Dhaka with 3+ years building Flutter apps, Angular web apps and AWS backends. My portfolio shows 19 projects, including apps live on Google Play and the App Store and systems built for Japanese clients, along with my 3 peer-reviewed ML papers, my work experience and how to reach me.
```
