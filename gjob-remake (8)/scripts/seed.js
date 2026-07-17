// Database Seed Script - Run with: npm run db:seed

const samplePosts = [
  {
    title: "SSC CGL 2026 Notification Released",
    category_id: 1,
    content: "Staff Selection Commission has released the Combined Graduate Level Examination 2026 notification. Total vacancies: 7500+.

<b>Selection Process:</b>
- Tier 1: Computer Based Examination
- Tier 2: Computer Based Examination
- Tier 3: Skill Test / Document Verification",
    excerpt: "SSC CGL 2026 notification out. 7500+ vacancies. Apply online now.",
    important_dates: "Apply Start: 01-06-2026
Last Date: 30-06-2026
Tier 1 Exam: August 2026",
    application_fee: "General/OBC: ₹100
SC/ST/PwD/Female: Free",
    age_limit: "18-32 years (as on 01-08-2026)",
    eligibility: "Bachelor's degree from recognized university",
    official_link: "https://ssc.gov.in",
    apply_link: "https://ssc.gov.in/apply",
    last_date: "2026-06-30",
    exam_date: "2026-08-15",
    status: "published",
    is_trending: 1
  },
  {
    title: "UPSC CDS 2 2026 Exam Date Announced",
    category_id: 1,
    content: "Union Public Service Commission has announced the Combined Defence Services Examination II 2026.

This exam is conducted for admission to Indian Military Academy, Indian Naval Academy, Air Force Academy and Officers Training Academy.",
    excerpt: "UPSC CDS 2 2026 exam date announced. Apply through upsc.gov.in",
    important_dates: "Notification: 15-05-2026
Apply Start: 15-05-2026
Last Date: 14-06-2026
Exam Date: 08-11-2026",
    application_fee: "General/OBC: ₹200
SC/ST/Female: Free",
    age_limit: "19-24 years (varies by academy)",
    eligibility: "Graduation (IMA/INA) or 12th (OTA)",
    official_link: "https://upsc.gov.in",
    apply_link: "https://upsconline.nic.in",
    last_date: "2026-06-14",
    exam_date: "2026-11-08",
    status: "published",
    is_trending: 1
  },
  {
    title: "IBPS PO 2026 Prelims Result Declared",
    category_id: 2,
    content: "Institute of Banking Personnel Selection has declared the Probationary Officer Preliminary Examination 2026 results.

Candidates can check their results using their registration number and password.",
    excerpt: "IBPS PO 2026 Prelims result declared. Check now at ibps.in",
    result_date: "2026-06-01",
    official_link: "https://ibps.in",
    status: "published",
    is_trending: 1
  },
  {
    title: "RRB NTPC 2026 Admit Card Released",
    category_id: 3,
    content: "Railway Recruitment Board has released the admit cards for NTPC CBT 2 Examination 2026.

Candidates can download their admit cards from the official RRB websites.",
    excerpt: "RRB NTPC 2026 CBT 2 admit card released. Download now.",
    important_dates: "Admit Card: 01-06-2026
Exam Date: 15-06-2026",
    exam_date: "2026-06-15",
    official_link: "https://rrbcdg.gov.in",
    status: "published",
    is_trending: 1
  },
  {
    title: "SSC CHSL 2026 Answer Key Released",
    category_id: 4,
    content: "Staff Selection Commission has released the provisional answer key for Combined Higher Secondary Level Examination 2026.

Candidates can raise objections till 10-06-2026.",
    excerpt: "SSC CHSL 2026 answer key released. Objections accepted till 10 June.",
    official_link: "https://ssc.gov.in",
    status: "published",
    is_trending: 0
  },
  {
    title: "UPSC Civil Services 2026 Syllabus",
    category_id: 5,
    content: "Complete syllabus for UPSC Civil Services Examination 2026.

<b>Preliminary Examination:</b>
- Paper 1: General Studies (200 marks)
- Paper 2: CSAT (200 marks)

<b>Mains Examination:</b>
- Essay (250 marks)
- GS Paper 1-4 (250 marks each)
- Optional Subject (500 marks)
- Interview (275 marks)",
    excerpt: "UPSC Civil Services 2026 complete syllabus. Download PDF.",
    official_link: "https://upsc.gov.in",
    status: "published",
    is_trending: 0
  }
];

console.log('Seed data prepared. Run via wrangler d1 execute command.');
console.log('Use the admin panel to add posts after deployment.');
