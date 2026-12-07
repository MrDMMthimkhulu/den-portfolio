// All the words on the site live here. Edit this file to change the content.

export const profile = {
  name: 'Den Mthimkhulu',
  eyebrow: 'Data analyst · Business analyst · Pretoria',
  headline: 'I find out why the data is wrong, then fix it where it starts.',
  intro:
    "I'm a final-year Bachelor of Information Science student at the University of Pretoria. This year I worked with a real client, the Rural Doctors Association of South Africa (RuDASA), on their member map and their webinar analytics. Below is what the problem was, what I built and what came out of it.",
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
  { href: '#map', label: 'Member map' },
  { href: '#webinars', label: 'Webinar dashboard' },
  { href: '#more', label: 'Other work' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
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
    title: 'SafeHaven GBV support platform',
    text: 'INL 370 capstone, team of five. I led data collection, data structure and analytics. Collected, cleaned and geocoded 127+ service locations across all 9 provinces, stored them in Supabase (PostgreSQL) for an interactive map, and built admin dashboards that show totals only to protect vulnerable users. Also built "Jennet", an AI support assistant on the Claude API that stays on topic, does not diagnose abuse and routes to SAPS, SADAG and Lifeline.',
    link: { href: 'https://gbv-platform-one.vercel.app', label: 'Open SafeHaven' },
  },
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
