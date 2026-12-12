// Project data. Claims here were checked against the live site, the source code
// or a real screen before they were written.
//
// Images: assets/projects/<dir>/<image>.webp, plus -800 and -320 versions
// (portrait images only have -320).
//
// `summary` is the one line on the home page card; `cover` is its image.

const shot = (image, label, alt) => ({ image, label, alt });

export const projects = [
  {
    slug: 'sldm-colleges',
    dir: 'sldm',
    name: 'SLDM Colleges',
    title: 'SLDM Colleges website and management system',
    category: 'Institutional website and school management',
    summary: 'School website with online admission and a staff control panel.',
    short:
      'A public website and staff control panel for a TESDA-accredited college in Quezon City. Visitors explore programs and apply online, and staff handle admissions, records and website content in one place.',
    live: 'https://sldm.edu.ph/',
    facts: [
      ['Client', 'SLDM College of Quezon City Inc.'],
      ['Type', 'Website and web application'],
      ['Status', 'Live'],
    ],
    cover: 'homepage',
    stack: ['react', 'tailwindcss', 'laravel', 'mysql', 'rest'],
    overview:
      'SLDM College offers TESDA training, competency assessment and Senior High School in Novaliches, Quezon City. The project covers two connected parts: the public website that students and parents see, and the control panel that school staff use behind it.',
    context:
      'A school website has to stay current. Programs open and close, enrollment schedules move, and announcements need to go out on time. The school also receives applications from different places: the website, the campus and Facebook.',
    problem:
      'When every website change needs a developer and applications arrive through several channels, information goes out of date and records get scattered. A Learners Profile Form filled in by hand also has to be encoded again before it is useful.',
    solution:
      'Staff update the website themselves through the control panel. Applicants complete the Learners Profile Form online, and the application goes straight to the school’s admissions list. From there, staff can review it and enroll the applicant as a student without typing the details again.',
    features: [
      ['Program pages', 'TESDA qualifications grouped by sector, Senior High School strands and assessment information.'],
      ['Online admission', 'The TESDA Learners Profile Form as a web form, with a completed copy to download.'],
      ['Admissions and students', 'Separate lists for TESDA and Senior High School, with status, filters and one-step enrollment.'],
      ['Employees and departments', 'Personnel records, positions and departments, archived instead of deleted.'],
      ['Website content', 'Homepage, courses, announcements, events and galleries, all editable by staff.'],
      ['Roles and audit log', 'Permissions set per role and module, and a record of changes made in the panel.'],
    ],
    contribution:
      'I developed the React website, the control panel and the Laravel API that connects them. I also designed the database, set up roles and permissions, and prepared the system for the school’s hosting.',
    note: 'Public pages were captured from the live website. Control panel screens come from a local copy with fictional records.',
    gallery: [
      shot('homepage', 'Homepage', 'SLDM College homepage with the headline Empowering Minds. Transforming Futures. over a photo of the campus'),
      shot('training-programs', 'Training programs', 'List of TESDA training qualifications grouped under the Tourism Sector'),
      shot('assessment-center', 'Assessment center', 'Page explaining the TESDA accredited assessment center and who can be assessed'),
      shot('admission-form', 'Online admission form', 'TESDA Learners Profile Form presented as an online form'),
      shot('homepage-mobile', 'Homepage on mobile', 'SLDM College homepage on a mobile screen'),
      shot('control-panel-dashboard', 'Control panel: dashboard', 'Control panel dashboard with enrolled students, pending applications and recent announcements'),
      shot('control-panel-students', 'Control panel: students', 'Student list with program, batch and enrollment status'),
      shot('control-panel-courses', 'Control panel: courses', 'Courses and qualifications table with sector, level and duration'),
      shot('control-panel-content-editor', 'Control panel: homepage editor', 'Editor for homepage buttons and hero slides'),
      shot('control-panel-theme', 'Control panel: theme', 'Theme settings with preset color palettes and custom colors'),
      shot('control-panel-roles', 'Control panel: roles', 'Roles and a permission matrix for each module'),
    ],
  },
  {
    slug: 'icct-cdjp',
    dir: 'icct-cdjp',
    name: 'ICCT CDJP Portal',
    title: 'ICCT Career Development and Job Placement Portal',
    category: 'Internship and job placement system',
    summary: 'Internship requirements, document review and job placement online.',
    short:
      'A portal that moves the Student Internship Program online. Students submit requirements and apply for openings, while placement staff review documents, schedule interviews and follow each student’s progress.',
    live: 'https://icct-cdjp.techthingzsolutions.com/',
    facts: [
      ['Users', 'Students, placement staff and administrators'],
      ['Type', 'Web application'],
      ['Status', 'Online, sign-in required'],
    ],
    cover: 'student-dashboard',
    stack: ['react', 'tailwindcss', 'laravel', 'mysql', 'rest'],
    overview:
      'The portal supports the Student Internship Program (SIP) of the Career Development and Job Placement Office at ICCT Colleges. Students, placement staff and administrators each get their own workspace around the same set of records.',
    context:
      'Before an internship starts, every student has to complete a list of documents: registration form, endorsement letter, waiver, resume and more. The office checks each one, coordinates with affiliate companies and keeps track of who has been placed.',
    problem:
      'On paper, that means queues at the office, outdated templates passed around in group chats, and no simple way for a student to know whether a document was accepted. Staff have to check files one by one to see who is still missing something.',
    solution:
      'Students download the current forms, upload signed copies and see the status of each document. Staff work through a review queue, approve a file or return it with remarks, and the student is notified. Once the requirements are complete, the student can apply for internship openings in the same portal.',
    features: [
      ['Requirement tracking', 'Nine SIP documents, each marked approved, pending, needs revision or not submitted.'],
      ['Document review', 'Staff preview a file beside the decision panel and can use ready-made remarks.'],
      ['Official forms', 'One place for current SIP forms and agreement templates.'],
      ['Internship openings', 'Postings with slots, required hours and work setup, matched to the student’s program.'],
      ['Applications', 'Submission, interview schedule and placement decision shown as a timeline.'],
      ['Reports and reminders', 'Progress per term and program, CSV export, and reminders for missing documents.'],
    ],
    contribution:
      'I designed and developed the full system: the React interface for all three user roles, the Laravel API, the database, and the review and application workflows. I also prepared the deployment and the setup guide.',
    note: 'The sign-in page was captured from the live site. Other screens come from a local copy with fictional students and companies.',
    gallery: [
      shot('sign-in', 'Sign in', 'Sign-in page of the ICCT CDJP Internship Portal'),
      shot('student-dashboard', 'Student: dashboard', 'Student dashboard with requirement progress, submission deadline and recent document activity'),
      shot('student-requirements', 'Student: requirements', 'List of required documents with upload status and review history'),
      shot('student-forms', 'Student: official forms', 'Table of official SIP forms available for download'),
      shot('student-internships', 'Student: internship openings', 'Internship openings with location, work setup, hours and available slots'),
      shot('student-applications', 'Student: applications', 'Two internship applications with a timeline from applied to interview to decision'),
      shot('student-dashboard-mobile', 'Student: dashboard on mobile', 'Student dashboard on a mobile screen'),
      shot('staff-dashboard', 'Staff: dashboard', 'Staff dashboard with documents awaiting review and requirement completion'),
      shot('staff-document-review', 'Staff: document review', 'Document preview beside a decision panel with remarks, needs revision and approve buttons'),
      shot('staff-students', 'Staff: students', 'Student list with document progress, status and placement'),
      shot('staff-applications', 'Staff: applications', 'Internship applications with interview schedule and status'),
      shot('staff-reports', 'Staff: reports', 'Term report with completion rate and status of each requirement'),
    ],
  },
  {
    slug: 'ride-hailing-car-rental',
    dir: 'ride-hailing-car-rental',
    name: 'Tech Thingz Ride-Hailing and Car Rental Platform',
    title: 'Tech Thingz Ride-Hailing and Car Rental Platform',
    category: 'Booking, dispatch and mobile apps',
    summary: 'Car rental website, dispatch dashboard and mobile apps.',
    short:
      'A pre-built platform by Tech Thingz Solutions for a startup based in the Philippines. It combines a car rental website, an operations dashboard, and separate mobile apps for passengers and drivers.',
    live: null,
    facts: [
      ['Company', 'Tech Thingz Solutions, for a startup in the Philippines'],
      ['Role', 'Full stack developer'],
      ['Status', 'Pre-built and turned over to another developer, not deployed'],
    ],
    cover: 'admin-live-operations',
    coverPosition: 'right top',
    stack: ['react', 'reactnative', 'tailwindcss', 'laravel', 'mysql', 'redis', 'reverb', 'mapbox'],
    overview:
      'The startup planned to offer car rental with a driver, airport transfers, chauffeur service, tours and on-demand rides. The platform brings these together: customers book online or through an app, drivers receive trips on their phones, and the office manages everything from one dashboard.',
    context:
      'Rentals and rides use the same cars. A vehicle reserved for a three-day rental should not receive a ride request, and the office needs to know where each car is and who is driving it.',
    problem:
      'Running rentals and rides in separate tools makes double booking easy. Without live locations, dispatching also depends on calling drivers one by one to ask who is nearby.',
    solution:
      'All services share one backend and one fleet record. When a passenger books a ride, the system looks for available drivers near the pickup point and sends them the offer. Once a driver accepts, the passenger and the office can both follow the trip on a map.',
    features: [
      ['Rental website', 'Fleet browsing, booking by date, checkout and booking tracking.'],
      ['Automatic dispatch', 'Trip offers sent to available drivers near the pickup point.'],
      ['Live operations map', 'Drivers online, active trips and vehicle positions updated in real time.'],
      ['Driver app', 'Online status, trip offers, earnings, commission and documents.'],
      ['Passenger app', 'Booking now or for later, live driver tracking, chat, receipts and ratings.'],
      ['Driver verification', 'Licenses and clearances reviewed before a driver can be approved.'],
      ['Fleet calendar', 'Which vehicle is booked, when it leaves and when it returns.'],
      ['Reports and payouts', 'Revenue reports, fare settlement and driver payout batches.'],
    ],
    contribution:
      'I worked on the platform as full stack developer: the Laravel API and database, the React website and admin dashboard, the React Native apps for passengers and drivers, and the real-time dispatch and map features. I then turned the project over to another developer.',
    note: 'Dashboard screens come from a local copy with fictional customers, drivers and trips. Driver app screens are from a screen recording, with trip addresses blurred. The website uses a working name, TTS Car Rental.',
    gallery: [
      shot('admin-live-operations', 'Dashboard: live operations', 'Live operations page with driver counts and a map of Metro Manila showing five vehicles'),
      shot('admin-trips', 'Dashboard: trips', 'Trip list with passenger, driver, route, fare and status'),
      shot('admin-trip-details', 'Dashboard: trip details', 'Details of one trip with route, fare, timeline and dispatch result'),
      shot('driver-app-home', 'Driver app: home', 'Driver app home screen with map, online switch and earnings for the day'),
      shot('driver-app-earnings', 'Driver app: earnings', 'Driver app earnings screen with fares, commission and recent trips'),
      shot('driver-app-account', 'Driver app: account', 'Driver app account screen with vehicle, license and documents'),
      shot('fleet', 'Website: fleet', 'Public fleet page with filters and cars available for rent'),
      shot('admin-fleet-calendar', 'Dashboard: fleet calendar', 'Monthly calendar showing bookings for each vehicle'),
      shot('admin-bookings', 'Dashboard: rental bookings', 'Rental bookings with dates, totals, payment and status'),
      shot('admin-driver-verification', 'Dashboard: driver verification', 'Driver profile with documents waiting for approval'),
      shot('admin-booking-reports', 'Dashboard: reports', 'Booking report with total revenue and monthly trend'),
      shot('admin-website-settings', 'Dashboard: website settings', 'Website settings for fonts, colors and page content'),
    ],
  },
  {
    slug: 'real-estate-platform',
    dir: 'real-estate',
    name: 'Real Estate Platform',
    title: 'Real estate listing and lead management platform',
    category: 'Property listings and lead management',
    summary: 'Property listings, site visit booking and a lead pipeline.',
    short:
      'A real estate platform built for Tech Thingz Solutions as a client demo. Buyers search listings and book site visits online, and the agency manages properties, appointments and leads.',
    live: null,
    facts: [
      ['Company', 'Tech Thingz Solutions'],
      ['Type', 'Web application, client demo'],
      ['Status', 'Not publicly deployed'],
    ],
    cover: 'homepage',
    stack: ['react', 'tailwindcss', 'laravel', 'mysql', 'rest'],
    overview:
      'The platform covers the path from finding a property to closing a sale. The public side presents listings and agents, and the private side gives the agency a place to manage inventory, appointments and inquiries.',
    context:
      'Property buyers compare many listings before they contact an agent, and most serious inquiries lead to a site visit. Agencies handle these through calls, messages and social media.',
    problem:
      'When inquiries come from several channels, some are missed and others are never followed up. Scheduling a visit can also take several messages before both sides agree on a time.',
    solution:
      'Buyers filter listings, open a property and choose an available visit schedule themselves. Every booking also creates a lead, which agents move through a pipeline from first contact to closing.',
    features: [
      ['Property search', 'Filters for location, price, type, status, bedrooms and amenities.'],
      ['Property pages', 'Photo gallery, amenities, agent contact and related listings.'],
      ['Site visit booking', 'Buyers choose a date and an available time slot.'],
      ['Lead pipeline', 'A board that shows the stage, priority and value of each inquiry.'],
      ['Reports', 'Leads, appointments and lead sources in charts, with export to Excel.'],
      ['Roles and permissions', 'Access set by role, from agents to administrators.'],
    ],
    contribution:
      'I developed the React storefront and admin dashboard and the Laravel API behind them, including search, appointment scheduling, lead management and role-based access.',
    note: 'Listings, names and figures in these screens are sample content.',
    gallery: [
      shot('homepage', 'Homepage', 'Real estate homepage with property search and a featured house'),
      shot('properties', 'Property search', 'Property listings with filters for price, type and bedrooms'),
      shot('property-details', 'Property details', 'Property page with price, location and photo gallery'),
      shot('site-visit-booking', 'Site visit booking', 'Page for choosing a property and booking a site visit'),
      shot('homepage-mobile', 'Homepage on mobile', 'Real estate homepage on a mobile screen'),
      shot('admin-dashboard', 'Admin: dashboard', 'Dashboard with properties, leads, appointments and monthly charts'),
      shot('admin-lead-pipeline', 'Admin: lead pipeline', 'Board with leads grouped into new, contacted, interested and site visit'),
      shot('admin-appointments', 'Admin: appointments', 'Site visit requests with approve and reschedule options'),
      shot('admin-reports', 'Admin: reports', 'Reports with monthly leads, conversion funnel and lead sources'),
      shot('admin-roles', 'Admin: roles', 'Roles and permissions for each part of the system'),
    ],
  },
  {
    slug: 'business-resource-manager',
    dir: 'business-resource-manager',
    name: 'Business Resource Manager',
    title: 'Business Resource Manager (BRM)',
    category: 'Business management system',
    summary: 'Finance, inventory and supply chain processes in one platform.',
    short:
      'Business software that brings finance, inventory and supply chain processes into one platform. I worked on moving the older system to Laravel.',
    live: null,
    facts: [
      ['Company', 'Accounting Software Consultants International Inc.'],
      ['Type', 'Web application'],
      ['Status', 'In development, company product'],
    ],
    cover: 'sign-in',
    stack: ['laravel', 'mysql', 'javascript', 'bootstrap'],
    overview:
      'Business Resource Manager is a product of Accounting Software Consultants International Inc. (ASCII), where I work as a full stack web developer. It covers core business processes such as finance, inventory and supply chain, all working from one database.',
    context:
      'A company that runs on BRM depends on it for daily transactions and reporting. The platform can hold more than one company, so users select theirs when they sign in.',
    problem:
      'The earlier version ran on a legacy codebase. Its functions were still needed, but the system had become harder to maintain and extend.',
    solution:
      'The system was moved to Laravel. Existing functions were carried over and refactored, so users keep the processes they know while the code is easier to work on.',
    features: [
      ['Client management', 'Client records kept in one module.'],
      ['Business transactions', 'Daily transactions recorded in a shared database.'],
      ['Automated reporting', 'Reports generated from the recorded transactions.'],
      ['Company selection', 'Users choose the company they are working on when signing in.'],
    ],
    contribution:
      'As part of the development team, I rebuilt features from the legacy system in Laravel, refactored existing code and developed web interfaces for new features.',
    note: 'This is an internal company product, so only the sign-in screen is shown.',
    gallery: [shot('sign-in', 'Sign in', 'Business Resource Manager sign-in screen with company selection')],
  },
  {
    slug: 'hris',
    dir: 'hris',
    name: 'Human Resource Information System',
    title: 'Human Resource Information System (HRIS)',
    category: 'Employee management system',
    summary: 'Employee records, timekeeping, payroll and loans in one system.',
    short:
      'Employee records, timekeeping, payroll and loans organized as separate modules, with a React interface and Lumen services.',
    live: null,
    facts: [
      ['Company', 'Accounting Software Consultants International Inc.'],
      ['Type', 'Web application, microservices'],
      ['Status', 'In development, company product'],
    ],
    cover: 'module-launcher',
    coverPosition: 'center top',
    stack: ['react', 'lumen', 'rest'],
    overview:
      'HRIS is another ASCII product. It helps companies manage employee information and the processes connected to it, from attendance to salary.',
    context:
      'Human resource work touches many records at once. An employee’s hours affect payroll, and a loan affects the deductions on the next payslip.',
    problem:
      'When these records are kept separately, HR staff spend time matching them, and one wrong entry can carry through to an employee’s pay.',
    solution:
      'Each HR function is its own module, opened from a single launcher. Behind the interface are separate Lumen services that communicate through REST APIs, so each part can be developed and updated on its own.',
    features: [
      ['Employee Manager', 'Employee records, personal details, performance and career progression.'],
      ['Timekeeping', 'Working hours, attendance, overtime and scheduling.'],
      ['Payroll', 'Salaries, earnings and deductions.'],
      ['Loan', 'Loan requests, balances and monthly amortization.'],
      ['Reporting dashboard', 'Reports on employee and workforce data.'],
    ],
    contribution:
      'I work on the system as a full stack developer, building React screens and the Lumen API endpoints they use.',
    note: 'This is an internal company product. The company and user names in this screen have been blurred.',
    gallery: [shot('module-launcher', 'Module launcher', 'HRIS launcher with Employee Manager, Timekeeping, Payroll and Loan modules')],
  },
  {
    slug: 'eminence-va',
    dir: 'eminence-va',
    name: 'Eminence VA Solutions',
    title: 'Eminence VA Solutions website',
    category: 'Business website and lead generation',
    summary: 'Lead generation website with built-in consultation booking.',
    short:
      'A website for a company that provides virtual assistants to businesses in the US and Canada. It explains the service and lets visitors book a consultation without leaving the site.',
    live: 'https://eminencevasolutions.com/',
    facts: [
      ['Client', 'Eminence VA Solutions'],
      ['Type', 'Business website'],
      ['Status', 'Live'],
    ],
    cover: 'homepage',
    stack: ['react', 'tailwindcss', 'javascript', 'gohighlevel'],
    overview:
      'Eminence VA Solutions matches trained virtual assistants from the Philippines with businesses in the US and Canada. The website introduces the service and turns interested visitors into booked consultations.',
    context:
      'The company serves fields such as law firms, credit repair, real estate and tax preparation. Visitors need to see quickly that the service applies to their industry before they commit to a call.',
    problem:
      'Outsourcing involves trust. A visitor has questions about the process, the pricing and the people, and a simple contact form does not answer them or make the next step easy.',
    solution:
      'The site answers those questions in order: industries served, daily tasks, how hiring works, pricing options and FAQs. Each section leads to the same action, a consultation booked through a GoHighLevel calendar built into the site.',
    features: [
      ['Industry sections', 'Support explained separately for each type of business.'],
      ['Process overview', 'Four steps from the first call to the assistant joining the team.'],
      ['Pricing options', 'Three service levels with expandable details.'],
      ['Consultation booking', 'A GoHighLevel calendar where visitors choose a date and time.'],
      ['FAQ and About pages', 'Answers to common questions and background on the company.'],
      ['Responsive layout', 'Designed for both desktop and mobile visitors.'],
    ],
    contribution:
      'I developed the website as a freelance project, from page layouts and responsive design to the GoHighLevel booking integration.',
    note: 'All screens were captured from the live website.',
    gallery: [
      shot('homepage', 'Homepage', 'Eminence VA Solutions homepage with consultation and services buttons'),
      shot('industries', 'Industries served', 'Cards describing support for law firms, credit repair, business funding and debt relief'),
      shot('how-it-works', 'How it works', 'Four-step process from first call to onboarding'),
      shot('pricing', 'Pricing options', 'Part-time, full-time and managed team support options'),
      shot('booking', 'Consultation booking', 'Booking page with a calendar for a strategy call'),
      shot('homepage-mobile', 'Homepage on mobile', 'Eminence VA Solutions homepage on a mobile screen'),
    ],
  },
  {
    slug: 'zzm-trading',
    dir: 'zzm-trading',
    name: 'ZZM Trading',
    title: 'ZZM Trading online ordering system',
    category: 'E-commerce and order management',
    summary: 'Online store for laptops with orders, stock and sales reports.',
    short: 'An online store for laptops and computer peripherals, with an admin side for orders, stock and sales.',
    live: null,
    facts: [
      ['Client', 'ZZM Trading'],
      ['Type', 'E-commerce, thesis project'],
      ['Status', 'Completed, no longer online'],
    ],
    cover: 'storefront',
    stack: ['php', 'mysql', 'javascript', 'bootstrap', 'paypal'],
    overview:
      'ZZM Online Ordering and Management System is a store for a seller of high-end laptops and desktop peripherals. It was my thesis project, and it received Best Project Presentation among 52 research papers at a multidisciplinary research festival in June 2024.',
    context:
      'ZZM Trading sells higher-priced items. Buyers compare specifications, look for discounts and want a choice of payment methods before they order.',
    problem:
      'Taking orders through messages makes it hard to keep product details, stock and payment status consistent, especially once several orders are open at the same time.',
    solution:
      'Customers browse by brand or category, add items to a cart and check out with their chosen payment method. On the admin side, each order moves from new to paid, to ship and completed, while stock levels and sales stay visible.',
    features: [
      ['Product catalog', 'Search, brands, categories, discounts and available stock.'],
      ['Cart and wishlist', 'Customers save items and order when they are ready.'],
      ['Payment options', 'GCash, Maya, PayPal, bank transfer and cash on delivery.'],
      ['Order tracking', 'Orders grouped by stage, with status updates and invoice numbers.'],
      ['Inventory alerts', 'Products that are running low are listed for restocking.'],
      ['Sales reports', 'Sales by month and by payment method.'],
    ],
    contribution:
      'I developed the storefront, the customer account pages and the admin panel in PHP and MySQL, and presented the project at the research festival.',
    note: 'Captured from a local copy with sample products, prices and orders.',
    gallery: [
      shot('storefront', 'Storefront', 'ZZM Trading homepage with a featured gaming laptop banner'),
      shot('product-page', 'Product page', 'Laptop product page with price, discount and available stock'),
      shot('admin-dashboard', 'Admin: dashboard', 'Admin dashboard with monthly sales, order counts and totals by payment method'),
      shot('admin-orders', 'Admin: orders', 'New orders with invoice number, amount, payment method and status control'),
      shot('admin-sales-report', 'Admin: sales report', 'Sales report listing orders, products, payment methods and dates'),
    ],
  },
  {
    slug: 'dict-recommender',
    dir: 'dict-recommender',
    name: 'DICT Course Recommender',
    title: 'DICT course recommender system',
    category: 'Training platform with recommendations',
    summary: 'Training portal that recommends courses to learners.',
    short:
      'A training portal that suggests related courses to learners, using a Python recommendation service connected to a Laravel application.',
    live: null,
    facts: [
      ['Type', 'Web application with machine learning'],
      ['Engagement', 'Freelance project'],
      ['Status', 'Not publicly deployed'],
    ],
    cover: 'recommended-courses',
    stack: ['laravel', 'python', 'flask', 'tailwindcss', 'mysql'],
    overview:
      'This system was built around the digital skills training programs of the Department of Information and Communications Technology (DICT). Learners sign in to see scheduled trainings and course suggestions, and administrators manage the schedule.',
    context:
      'Training programs cover many topics and levels. Learners usually see them as one long list, arranged by date.',
    problem:
      'A long list does not tell a learner what to take next. Someone interested in one subject can easily miss a related course that suits their level.',
    solution:
      'A Python service compares course content and finds the closest matches. The Laravel application requests those results and shows them on the learner’s dashboard, next to the scheduled trainings.',
    features: [
      ['Course recommendations', 'Similar courses found by comparing course content, with level and rating.'],
      ['Learner accounts', 'Registration and a profile with personal and agency details.'],
      ['Training schedule', 'Upcoming, ongoing and completed trainings with platform and instructor.'],
      ['Event management', 'Administrators create, edit and remove trainings.'],
      ['Separate ML service', 'Recommendations run in their own Flask API, so the model can be updated independently.'],
    ],
    contribution:
      'I built the Laravel application for learners and administrators and connected it to the Python recommendation service.',
    note: 'Captured from a local copy with sample trainings and accounts.',
    gallery: [
      shot('learner-dashboard', 'Learner dashboard', 'Learner dashboard with a DICT banner and quick actions'),
      shot('recommended-courses', 'Recommended courses', 'Recommended courses with difficulty and rating'),
      shot('registration', 'Registration', 'Account registration page'),
      shot('admin-training-events', 'Admin: training events', 'Events management table with schedule and status'),
      shot('admin-create-course', 'Admin: create a course', 'Form for creating a new course or event'),
    ],
  },
  {
    slug: 'dlsu-volleyball',
    dir: 'dlsu-volleyball',
    name: 'DLSU Volleyball Records',
    title: 'DLSU Volleyball Records mobile app',
    category: 'Mobile app front end',
    summary: 'Mobile app for post-game reports by season, team and player.',
    short:
      'A mobile app where volleyball coaches read post-game reports by season, team and player. A freelance project covering the front end only.',
    live: null,
    facts: [
      ['Type', 'Mobile application'],
      ['Scope', 'Front end only'],
      ['Engagement', 'Freelance project'],
    ],
    cover: 'season-matches',
    stack: [],
    overview:
      'The app gives volleyball coaches a place to read post-game reports. Reports are organized by season, team and player, with separate views for the men’s and women’s teams.',
    context: 'Coaches review several skills after every match, and they often need the numbers while away from a desk.',
    problem: 'Match statistics are hard to read at a glance when they stay on score sheets or in long tables.',
    solution:
      'Coaches choose a season, team or player and open the report they need. A match opens as a panel over the list, so they can check one game and go straight back to the others.',
    features: [
      ['Season view', 'Matches listed by opponent, season and match number.'],
      ['Team view', 'Teams with number of players, match and season.'],
      ['Player view', 'Players with jersey number, position and season.'],
      ['Game report', 'Teams, competition and scores for the selected match.'],
      ['Team report', 'Serve, attack, dig, block, set and reception efficiency.'],
      ['Men’s and women’s teams', 'One switch changes the records shown.'],
    ],
    contribution: 'I developed the front end of the app as a freelance project.',
    note: 'Screens are from a recording of the app. Names of the coach and players have been blurred.',
    gallery: [
      shot('season-matches', 'Season', 'Post-game reports listed by match for season 87'),
      shot('game-report', 'Game report', 'Game report panel for DLS vs UST opened over the match list'),
      shot('teams', 'Teams', 'Team view with two men’s volleyball teams'),
      shot('players', 'Players', 'Player view with jersey number, position and season, names blurred'),
      shot('team-report', 'Team report', 'Team report with overall efficiency and a figure for each skill'),
    ],
  },
];

// Text only: no genuine screenshots of these are available yet.
export const earlier = {
  heading: 'More projects',
  items: [
    {
      name: 'HRIS Mobile',
      text: 'Mobile application for the Human Resource Information System of Accounting Software Consultants International Inc.',
      stack: 'Mobile application',
    },
    {
      name: 'Marj Laynesa Catering Booking System',
      text: 'A booking platform for a growing food business, with online booking, menu management and integration with multiple payment gateways. Thesis project.',
      stack: 'HTML/CSS/JS, PHP, MySQL, Payment API',
    },
    {
      name: 'Lab Guard Pro IoT Security System',
      text: 'An award-winning laboratory security system that connects Arduino sensors to a web application, with real-time monitoring, alerts and remote access. Completed.',
      stack: 'Arduino, IoT, sensor networks, web integration',
    },
  ],
};
