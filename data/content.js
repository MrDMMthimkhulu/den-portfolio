// All the words on the site live here. Edit this file to change the content.

export const profile = {
  name: 'Den Mthimkhulu',
  eyebrow: 'Data analyst · Business analyst · Pretoria',
  headline: 'I find out why the data is wrong, then fix it where it starts.',
  intro:
    "I'm a final-year Bachelor of Information Science student at the University of Pretoria. This year I worked with a real client, the Rural Doctors Association of South Africa (RuDASA), on their member map and their webinar analytics. Each project below has its own page with the problem, what I built and the business value.",
  facts: [
    { bold: 'BIS', text: 'University of Pretoria, graduating May 2027' },
    { bold: '71 hours', text: 'of client work against 40 required' },
    { text: 'Looking for Junior Solution Analyst, Business Analyst and Data Analyst roles' },
  ],
  email: 'denmmthimkhulu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/den-mthimkhulu-103282451',
  linkedinLabel: 'linkedin.com/in/den-mthimkhulu-103282451',
  location: 'Pretoria, South Africa',
}

export const nav = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#certifications', label: 'Certificates' },
  { href: '/#contact', label: 'Contact' },
]

export const mapProject = {
  id: 'map',
  eyebrow: 'Solo project · RuDASA client project, 2026',
  title: 'The RuDASA member map',
  impact: {
    problem:
      'The first version of the map put Eastern Cape members in other countries, because people typed their workplace by hand. Member details were years out of date, and the map could not show members without risking their personal information.',
    solution:
      'I rebuilt the sign-up form with Province, District and Facility dropdowns (2,844 facilities), added a page where members update their own details, and set up an Apps Script that cleans the data every 15 minutes without touching the live sheet. The map shows facility names and districts only.',
    value: [
      'RuDASA can see at a glance where its members work and which areas to visit with a "RuDASA Roadshow" to grow membership.',
      'Locations are correct from the start, so nobody has to clean the data by hand.',
      'Members update their own details, which makes a yearly "update your information" campaign possible.',
      'Members are protected, because only facility names and districts are shown.',
      'It is the base for RuDASA\'s planned Rural Barometer of Health Services.',
    ],
  },
  embed: {
    src: 'https://lookerstudio.google.com/embed/reporting/03a387dc-5b5b-4bf7-ada7-9d952d863615/page/xe1yF',
    link: 'https://datastudio.google.com/reporting/03a387dc-5b5b-4bf7-ada7-9d952d863615/page/xe1yF',
    title: 'RuDASA member map (Looker Studio)',
    caption: 'The live member map. It shows facility names and districts only, with no member names. Use the full report link if the map is hard to use on a small screen.',
  },
  tags: ['Individual work', 'Looker Studio', 'Google Sheets', 'Apps Script'],
  intro: [
    'RuDASA has about 2,000 members working in rural health facilities. They wanted a map showing where members work and what profession they are. The first attempt used the sign-up spreadsheet directly, and members in the Eastern Cape were showing up in other countries.',
    'I took this part on my own. I agreed the map criteria with the client, found the cause of the bad locations, fixed it, and built the map and a facility summary.',
  ],
  problem:
    'Members typed their workplace into free text boxes. Spellings varied, the same facility showed up under several names, and some entries could not be placed correctly. The sign-up form had also changed several times since 1996.',
  fix:
    'Province, District and Facility dropdowns on the sign-up form, covering 2,844 facilities, so a location is picked and never typed. That fixes wrong locations at the source instead of cleaning them up every time.',
  pipeline: [
    { label: 'Capture', title: 'Sign-up form', text: 'Dropdowns for province, district and facility.' },
    { label: 'Store', title: 'Live member sheet', text: 'Updates as people join. I never edit it by hand.' },
    { label: 'Clean', title: 'Apps Script', text: 'Cleans a copy every 15 minutes, so the live sheet is left alone.' },
    { label: 'Show', title: 'Looker Studio map', text: 'Facility names and districts only. No member names.' },
  ],
  did: [
    'Worked with the client to define the map criteria and what reports they needed. Delivered a Looker Studio member map and a facility summary with profession counts.',
    'Traced the wrong locations to the free-text fields and rebuilt the sign-up form with dropdowns.',
    'Built a self-service page and link so existing members can update their own details. Some had been qualified for years and still showed as students.',
    'Merged 27 near-duplicate facility names and geocoded 2,844 facilities.',
    'Fixed data loss caused by overlapping triggers in the Apps Script.',
    "Published only facility names and districts, to protect members' personal information.",
    'Traced the email failures on the sign-up flow to missing DKIM and SPF records.',
    'Checked the map against the raw data to make sure they matched.',
  ],
  quote: {
    text: 'The RuDASA Map is a really useful tool for us to see at a glance where our members are and areas that should be part of a "RuDASA Roadshow" to increase membership in those areas.',
    by: 'Stephanie Homer, outgoing RuDASA Office Co-ordinator, reference letter, October 2026',
  },
}

export const webinarProject = {
  id: 'webinars',
  eyebrow: 'Group project · RuDASA client project, 2026',
  title: 'The webinar analytics dashboard',
  impact: {
    problem:
      'Four years of webinar data sat in separate Zoom exports (registrations, participants and poll answers for every webinar). It was hard to see trends across webinars, and the client wanted an easier way to count CPD points.',
    solution:
      'As a group we brought the 32 webinars into one Looker Studio dashboard, with filters for year, topic and province, a table per webinar and a funnel from registration to CPD eligibility.',
    value: [
      'One place to answer the client\'s questions across all 32 webinars and 4,817 registrations.',
      'Shows where people drop off: a 53.06% attendance rate and a 60.21% poll completion rate.',
      'Shows who the audience is: about 79% doctors, and 10.99% community service doctors, who are RuDASA\'s target group.',
      'Shows where attendees come from. The Eastern Cape has the most.',
      'Helps plan future webinars, because the most popular topics are easy to see.',
      'Staff who are not technical can use it with the filters, with no spreadsheets needed.',
    ],
  },
  embed: {
    src: 'https://lookerstudio.google.com/embed/reporting/7def4c9e-f6fc-4da7-94d6-8c0db26e5e49/page/page_12345',
    link: 'https://datastudio.google.com/reporting/7def4c9e-f6fc-4da7-94d6-8c0db26e5e49/page/page_12345',
    title: 'RuDASA webinar analytics dashboard (Looker Studio)',
    caption: 'The live dashboard. Use the filters at the top for year, topic and province.',
  },
  tags: ['Team of five', 'Looker Studio', 'Zoom exports'],
  intro: [
    'RuDASA runs onboarding webinars for new community service doctors and had four years of Zoom reports sitting in separate files. Every webinar produces three exports (registrations, participants and poll answers), which made questions across all of them slow to answer. I worked on this one with the rest of the group.',
    'The goal was a dashboard that someone who is not technical can open and use. It answers the questions the client wrote down: how many registered versus attended, which topics were popular, which provinces people came from, how many were doctors, and how many earned CPD points.',
  ],
  numbers: [
    { value: '32', label: 'webinars covered' },
    { value: '4,817', label: 'registrations' },
    { value: '2,556', label: 'attendees' },
    { value: '53.06%', label: 'attendance rate' },
    { value: '60.21%', label: 'poll completion' },
    { value: '53.60%', label: 'CPD eligible' },
  ],
  image: {
    src: '/dashboard.jpg',
    alt: 'Part of the RuDASA webinar analytics dashboard showing totals, attendance by province, member versus non-member attendance, profession mix and most popular topics',
    width: 1000,
    height: 899,
    caption:
      'Screenshot of part of the dashboard. It has filters for year, topic and province, plus a per-webinar table and a funnel from registration to CPD eligibility. Numbers are totals only, with no names of attendees.',
  },
  why:
    "CPD points depend on attending for long enough and completing the poll, so the registration to attendance to poll to CPD funnel shows the client where people drop off. The province chart also shows where RuDASA's webinar audience is concentrated.",
}

export const otherWork = [
  {
    title: 'INL 340 Memory Chest',
    text: 'Group project. Set up a SharePoint repository with a 15-field Dublin Core-style metadata scheme and neutral choice lists, so everyone describes items the same way.',
  },
  {
    title: 'INL 320 SenseMaker',
    text: 'Group project. Analysed responses to "2026 UP Perspectives on AI", found three emerging patterns and presented them in a group report and a 10-minute recorded presentation.',
  },
]

export const skills = [
  { title: 'Excel and data', text: 'Excel (cleaning, validation, de-duplication, analysis), Google Sheets, root-cause analysis, SQL, Supabase and PostgreSQL.' },
  { title: 'Business analysis', text: 'Client requirements, reporting needs, testing and verifying results, documentation, metadata design, teamwork.' },
  { title: 'Reporting and tools', text: 'Looker Studio, dashboards and maps, Google Apps Script, SharePoint, Vercel, Claude API integration, conversational AI design.' },
]

export const skillsNote =
  'Languages: English, Zulu, Siswati.'

export const contactNote =
  "I'm available for the Johannesburg placement and for remote coaching. A reference letter from RuDASA (October 2026) is available on request."

export const certifications = {
  title: 'Certifications',
  intro:
    'I am working through the Google Data Analytics Professional Certificate on Coursera. I have finished 2 of the 8 courses so far and I am still going.',
  items: [
    {
      name: 'Foundations: Data, Data, Everywhere',
      issuer: 'Google, offered through Coursera',
      date: 'Completed 4 June 2026',
      verify: 'https://coursera.org/verify/BVHEXU7VVEVQ',
    },
    {
      name: 'Ask Questions to Make Data-Driven Decisions',
      issuer: 'Google, offered through Coursera',
      date: 'Completed 6 June 2026',
      verify: 'https://coursera.org/verify/SFQJX88X8YFT',
    },
  ],
}

// Cards on the homepage. Each one links to /projects/<slug>.
export const projects = [
  {
    slug: 'rudasa-member-map',
    title: 'RuDASA member map',
    role: 'Solo project',
    client: 'Client: Rural Doctors Association of South Africa',
    summary:
      'A live map of where about 2,000 rural health members work, built on clean data that fixes itself at the source.',
    value: 'RuDASA can see where its members are and plan where to grow.',
    tags: ['Looker Studio', 'Google Sheets', 'Apps Script'],
  },
  {
    slug: 'webinar-analytics-dashboard',
    title: 'Webinar analytics dashboard',
    role: 'Group project',
    client: 'Client: Rural Doctors Association of South Africa',
    summary:
      'One dashboard for four years of Zoom webinar data: attendance, topics, provinces, professions and CPD points.',
    value: 'One view across 32 webinars and 4,817 registrations.',
    tags: ['Looker Studio', 'Zoom exports'],
  },
  {
    slug: 'safehaven',
    title: 'SafeHaven GBV support platform',
    role: 'Capstone, team of five · Data lead',
    client: 'University of Pretoria, INL 370',
    summary:
      'A free, multilingual GBV information platform: service map, AI assistant, learning hub and data dashboard. I led the data work.',
    value: 'Puts scattered help in one place and shows where shelter coverage is thin.',
    tags: ['Supabase', 'PostgreSQL', 'Claude API', 'Vercel'],
  },
]

export const safehaven = {
  id: 'safehaven',
  eyebrow: 'Capstone project · INL 370, team of five · 2026',
  title: 'SafeHaven: a GBV information and support platform',
  tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Claude API', 'Leaflet', 'Vercel'],
  link: { href: 'https://gbv-platform-one.vercel.app', label: 'Open the live platform' },
  intro: [
    'SafeHaven is a free, multilingual web platform for women and girls affected by gender-based violence (GBV) in South Africa, and for the family, friends, teachers and community workers who want to help. It was our INL 370 capstone, built around UNESCO\'s Information for All Programme.',
  ],
  impact: {
    problem:
      'Support for GBV survivors exists in South Africa (shelters, hotlines, Thuthuzela Care Centres, protection orders), but the information is spread across dozens of disconnected government sites, static PDFs, NGO pages and word of mouth. The problem is not that help is missing. It is that people cannot quickly find it, trust it and act on it, often while in danger or under time pressure.',
    solution:
      'One platform that brings it together: a map of shelters and services, an AI assistant called Jennet, a Learning Hub with courses, quizzes and certificates, and a data dashboard. My part was all of the data work behind it: collecting, cleaning, geocoding and visualising the data.',
    value: [
      'Help is in one place instead of dozens of websites, which cuts the time, confusion and risk of finding it.',
      '127+ service locations across all 9 provinces are on a searchable map, instead of static PDF lists.',
      'The insights dashboard turns signup and coverage data into patterns such as shelter gaps by province, backed by SAPS and HSRC statistics. That is evidence for where support is missing.',
      'It serves two audiences: people in crisis, and people building the understanding to support them.',
      'Users are protected: a Quick Exit button, and admin dashboards that show totals only.',
    ],
  },
  role: 'I was the Data Analysis, Collection, Cleaning and Visualisation Lead. I did all the data work behind the insights dashboard on my own, so one person handled collection, cleaning and visualisation from start to finish and the data stayed consistent. I also directed the data structure and analytics requirements for the team.',
  did: [
    'Collected, cleaned and geocoded 127+ service locations across all 9 provinces (shelters, care centres and legal aid), checked against primary sources.',
    'Designed the data structure in Supabase (PostgreSQL) for the interactive map and the admin screen.',
    'Built the insights dashboard that turns raw signup demographics and shelter data into patterns like provincial coverage gaps, using SAPS and HSRC statistics.',
    'Built admin dashboards for signup demographics, completions, quiz averages and pass rates. They show totals only, to protect vulnerable users.',
    'Worked with the team on Jennet, the AI assistant, which sticks to GBV topics, does not diagnose, and sends people to the right help (SAPS and the GBV Command Centre if someone is in danger, SADAG and Lifeline for self-harm).',
    'Used Claude AI to help generate and debug code, then tested and verified the results myself, including API and deployment errors.',
  ],
  features: [
    { title: 'Service map', text: 'A filterable map of shelters, Thuthuzela Care Centres and police family violence units, managed through an admin panel.' },
    { title: 'Jennet, the AI assistant', text: 'Answers questions in plain language, scoped to GBV, with two levels of safety routing.' },
    { title: 'Learning Hub', text: 'Short courses, quizzes and a myth versus fact game, with PDF certificates that can be verified.' },
    { title: 'Our Data', text: 'Charts of sexual offences by province from SAPS, so gaps in coverage are visible.' },
    { title: 'Built for safety', text: 'A Quick Exit button, mobile-friendly pages, and different wording for girls under 18 and women over 18.' },
    { title: 'Built for South Africa', text: 'Set up to support all 11 official languages, with English and isiZulu first.' },
  ],
  built: [
    'Next.js (pages router) for the site and server-side API routes',
    'Supabase (PostgreSQL) with row level security so only admins can write data',
    'Leaflet and OpenStreetMap for the map. We started with Looker Studio and moved so we could style it to match the site',
    'Claude API for Jennet, called from a server-side route so the key never reaches the browser',
    'pdf-lib for certificates, each with its own ID so it can be verified',
    'next-i18next for translations, hosted on Vercel',
  ],
}
