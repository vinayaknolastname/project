const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ExternalHyperlink, BorderStyle, LevelFormat } = require('docx');
const fs = require('fs');
const path = require('path');

// Update this after creating the GitHub repository
const GITHUB_URL = process.env.GITHUB_URL || 'https://github.com/vinayakarya/cartingo';
const STUDENT_NAME = process.env.STUDENT_NAME || 'Vinayak';
const COURSE_CODE = '23ONMCR-753';
const PROJECT_TITLE = 'Cartingo: A Multi-Vendor E-Commerce Web Application';

function h1(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
  });
}

function h2(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 160 },
  });
}

function p(...runs) {
  return new Paragraph({
    children: runs.map((r) => (typeof r === 'string' ? new TextRun(r) : r)),
    spacing: { after: 140, line: 360 },
    alignment: AlignmentType.JUSTIFIED,
  });
}

function bullet(text) {
  return new Paragraph({
    text,
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 80, line: 360 },
  });
}

function blank() {
  return new Paragraph({ text: '', spacing: { after: 120 } });
}

const doc = new Document({
  styles: {
    default: {
      document: {
        styles: [
          {
            id: 'Normal',
            run: { font: 'Times New Roman', size: 24 }, // 12pt
          },
        ],
      },
    },
    paragraphStyles: [
      {
        id: 'Heading1',
        name: 'Heading 1',
        basedOn: 'Normal',
        next: 'Normal',
        quickStyle: true,
        run: { size: 28, bold: true, font: 'Times New Roman' },
        paragraph: { spacing: { before: 360, after: 200 } },
      },
      {
        id: 'Heading2',
        name: 'Heading 2',
        basedOn: 'Normal',
        next: 'Normal',
        quickStyle: true,
        run: { size: 26, bold: true, font: 'Times New Roman' },
        paragraph: { spacing: { before: 280, after: 160 } },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: '•',
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
      {
        reference: 'numbers',
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: '%1.',
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          margin: { top: 1440, bottom: 1440, left: 1800, right: 1800 }, // ~1.25 inch sides
        },
      },
      children: [
        // TITLE PAGE
        blank(), blank(), blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: 'CENTRE FOR DISTANCE & ONLINE EDUCATION', bold: true, size: 28, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: 'CHANDIGARH UNIVERSITY', bold: true, size: 32, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: 'MAJOR PROJECT REPORT', bold: true, size: 30, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: `(Course Code: ${COURSE_CODE})`, size: 24, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: 'Submitted in partial fulfilment of the requirements for the award of', size: 22, font: 'Times New Roman', italics: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: 'Master of Computer Applications (MCA)', bold: true, size: 26, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: 'Project Title', size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: PROJECT_TITLE, bold: true, size: 28, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: 'Submitted by', size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: STUDENT_NAME, bold: true, size: 26, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: 'Fourth Semester', size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: `Academic Year: 2025–26`, size: 22, font: 'Times New Roman' })],
        }),

        // DECLARATION
        h1('1. Declaration'),
        p(`I hereby declare that the major project titled “${PROJECT_TITLE}” submitted for the course ${COURSE_CODE} is my original individual work. The project has been completed under the guidelines of Centre for Distance & Online Education, Chandigarh University. The source code and report contents are prepared by me and have not been submitted elsewhere for any degree or diploma.`),
        blank(),
        p(new TextRun({ text: `Name: ${STUDENT_NAME}`, bold: true })),
        p('Date: _______________'),
        p('Signature: _______________'),

        // ACKNOWLEDGEMENT
        h1('2. Acknowledgement'),
        p('I express my sincere gratitude to Chandigarh University and the Centre for Distance & Online Education for providing the opportunity to undertake this major project. I thank the faculty members and mentors for their guidance in software engineering practices, database design, and modern web application development. I also acknowledge the open learning ecosystem of tools such as Node.js, Next.js, Express.js, and MySQL that enabled practical implementation of this project.'),

        // ABSTRACT
        h1('3. Abstract'),
        p(`${PROJECT_TITLE} is a full-stack multi-vendor e-commerce web application developed as the MCA Fourth Semester Major Project (${COURSE_CODE}). The system allows customers to browse products, manage cart and addresses, apply coupons, place orders, and submit product ratings. Store owners can register shops, add and manage products, and process orders. Administrators can approve stores, manage coupons, and monitor platform statistics.`),
        p('The application follows a three-tier architecture: Next.js (React) frontend, Node.js Express REST API backend, and MySQL 8 relational database. Redux Toolkit is used for client-side cart and session UI state, while persistent business data is stored in MySQL. The project demonstrates Software Development Life Cycle (SDLC) steps including requirement analysis, design, coding, implementation, and testing.'),
        p(new TextRun({ text: 'Keywords: ', bold: true }), 'E-Commerce, Multi-Vendor Marketplace, Next.js, Node.js, Express.js, MySQL, RDBMS, MCA Major Project'),

        // PROJECT LINK
        h1('4. Project Source Code (GitHub Link)'),
        p('The complete source code of this major project is available on GitHub at the following repository link:'),
        blank(),
        new Paragraph({
          spacing: { after: 200, line: 360 },
          children: [
            new TextRun({ text: 'GitHub Repository: ', bold: true, font: 'Times New Roman', size: 24 }),
            new ExternalHyperlink({
              children: [
                new TextRun({
                  text: GITHUB_URL,
                  style: 'Hyperlink',
                  color: '0563C1',
                  underline: {},
                  font: 'Times New Roman',
                  size: 24,
                }),
              ],
              link: GITHUB_URL,
            }),
          ],
        }),
        p('Clone command:'),
        new Paragraph({
          spacing: { after: 140, line: 360 },
          children: [new TextRun({ text: `git clone ${GITHUB_URL}.git`, font: 'Courier New', size: 20 })],
        }),
        p('Please open the GitHub link above to review the full project source code, folder structure, database schema, and run instructions.'),

        // INTRODUCTION
        h1('5. Introduction'),
        h2('5.1 Problem Statement'),
        p('Traditional single-store e-commerce systems do not efficiently support multiple independent sellers on one platform. There is a need for a multi-vendor marketplace where sellers can register stores, manage inventory, and fulfill orders, while a central admin verifies sellers and controls coupons and platform analytics.'),
        h2('5.2 Objectives'),
        bullet('To develop a multi-vendor e-commerce web application using modern web technologies.'),
        bullet('To implement role-based modules for Customer, Store Owner, and Admin.'),
        bullet('To persist application data using MySQL RDBMS.'),
        bullet('To expose business operations through a Node.js Express REST API.'),
        bullet('To prepare documentation as per university major project guidelines.'),
        h2('5.3 Broad Area of Application'),
        bullet('Database Management Systems'),
        bullet('Software Engineering'),
        bullet('Application Development Technologies'),
        bullet('Computer Communication and Networking (HTTP REST / TCP-IP based web)'),

        // RESOURCES
        h1('6. Resources Required (Synopsis Details)'),
        h2('6.1 Hardware Requirements'),
        bullet('Processor: Pentium-IV or above'),
        bullet('RAM: Minimum 2 GB (8 GB recommended)'),
        bullet('Hard Disk: Minimum 40 GB free space'),
        bullet('Graphics card / display and standard interfaces'),
        h2('6.2 Software Requirements'),
        bullet('Front-end / IDE: Visual Studio Code, Next.js 15, React 19, Tailwind CSS'),
        bullet('Coding Technology: JavaScript'),
        bullet('Backend: Node.js + Express.js'),
        bullet('RDBMS: MySQL 8 (mysql2 driver)'),
        bullet('State Management: Redux Toolkit'),
        bullet('Operating System: Windows 10 / macOS / Linux'),
        bullet('Tools: Docker (optional for MySQL), npm, Git, GitHub'),

        // SDLC
        h1('7. SDLC of the Project'),
        h2('7.1 Phase 1 — Identification'),
        p('In this phase the problem was identified as the need for a multi-vendor shopping platform. Tools selected were Next.js for UI, Express for API, and MySQL for storage. Hardware and software requirements were listed as per university synopsis format.'),
        h2('7.2 Phase 2 — Development'),
        p('Design included ER modeling for users, stores, products, addresses, coupons, orders, order items, and ratings. Implementation covered frontend pages, REST APIs, database schema creation, and seed data for demonstration.'),
        h2('7.3 Phase 3 — Documentation & Evaluation'),
        p('Project report, source code repository, run instructions, and presentation materials were prepared for internal/external evaluation as defined for course code 23ONMCR-753.'),

        // DESIGN
        h1('8. System Design'),
        h2('8.1 Architecture'),
        p('The system uses a three-tier architecture:'),
        bullet('Presentation Layer: Next.js frontend (port 3000)'),
        bullet('Application Layer: Express REST API (port 5000)'),
        bullet('Data Layer: MySQL 8 database (port 3306)'),
        h2('8.2 Database Design (MySQL Tables)'),
        bullet('users — customer/admin/seller identity'),
        bullet('stores — seller shops with approval status'),
        bullet('products — catalog items linked to stores'),
        bullet('addresses — delivery addresses'),
        bullet('coupons — discount codes'),
        bullet('orders — purchase headers'),
        bullet('order_items — line items of an order'),
        bullet('ratings — product reviews'),
        h2('8.3 Modules'),
        bullet('Customer Module: Home, Shop, Product details, Cart, Orders, Ratings'),
        bullet('Store Module: Dashboard, Add Product, Manage Product, Orders'),
        bullet('Admin Module: Dashboard, Live Stores, Approve Stores, Coupons'),

        // IMPLEMENTATION
        h1('9. Coding & Implementation'),
        h2('9.1 Frontend Implementation'),
        p('The frontend is built with Next.js App Router. Public routes serve the customer experience. Authenticated-style dashboards for store and admin are provided under /store and /admin. Redux slices manage cart, product list cache, addresses, and ratings in the browser after data is loaded from the API.'),
        h2('9.2 Backend Implementation'),
        p('The Express server exposes REST endpoints under /api for products, stores, orders, coupons, addresses, ratings, and dashboards. The mysql2 connection pool communicates with MySQL. Schema and seed scripts initialize demo data for evaluation.'),
        h2('9.3 Important API Endpoints'),
        bullet('GET /api/products — list products'),
        bullet('POST /api/products — add product'),
        bullet('GET /api/stores — list/filter stores'),
        bullet('POST /api/stores — create store application'),
        bullet('GET/POST /api/orders — fetch/place orders'),
        bullet('GET/POST/DELETE /api/coupons — coupon management'),
        bullet('GET /api/dashboard/admin — admin analytics'),
        bullet('GET /api/dashboard/store — seller analytics'),

        // HOW TO RUN
        h1('10. How to Run the Project'),
        new Paragraph({
          spacing: { after: 80, line: 360 },
          numbering: { reference: 'numbers', level: 0 },
          children: [new TextRun('Clone the repository from GitHub:')],
        }),
        new Paragraph({
          spacing: { after: 120 },
          children: [new TextRun({ text: `git clone ${GITHUB_URL}.git && cd cartingo`, font: 'Courier New', size: 20 })],
        }),
        new Paragraph({
          spacing: { after: 80, line: 360 },
          numbering: { reference: 'numbers', level: 0 },
          children: [new TextRun('Start MySQL (Docker): npm run db:up')],
        }),
        new Paragraph({
          spacing: { after: 80, line: 360 },
          numbering: { reference: 'numbers', level: 0 },
          children: [new TextRun('Initialize & seed DB: npm run db:init && npm run db:seed')],
        }),
        new Paragraph({
          spacing: { after: 80, line: 360 },
          numbering: { reference: 'numbers', level: 0 },
          children: [new TextRun('Start backend: npm run dev:server  (http://localhost:5000)')],
        }),
        new Paragraph({
          spacing: { after: 160, line: 360 },
          numbering: { reference: 'numbers', level: 0 },
          children: [new TextRun('Start frontend: npm run dev  (http://localhost:3000)')],
        }),
        p(new TextRun({ text: 'Demo coupons: ', bold: true }), 'OFF20, NEW20, OFF10'),
        p(new TextRun({ text: 'Local DB (Docker): ', bold: true }), 'host 127.0.0.1, database gocart, user gocart, password gocart123'),

        // TESTING
        h1('11. Testing'),
        bullet('Unit/manual API checks for product listing, store approval, coupon create/delete.'),
        bullet('Functional testing of cart add/remove, address save, and place order flow.'),
        bullet('Admin dashboard metric verification after seeding sample orders.'),
        bullet('UI testing of customer, store, and admin routes on desktop and mobile widths.'),

        // APPLICATIONS
        h1('12. Application / Scope'),
        p('This project can be used as a base for campus marketplace systems, local seller platforms, and SME online store networks. Future enhancements may include payment gateway integration, JWT authentication, image upload service, and deployment on cloud hosting.'),

        // CONCLUSION
        h1('13. Conclusion'),
        p(`The major project “${PROJECT_TITLE}” successfully demonstrates end-to-end full-stack development using Next.js, Node.js/Express, and MySQL. It fulfills the learning objectives of the MCA major project by combining software engineering practices with practical RDBMS-backed application development. The GitHub repository contains the complete source code for evaluation and future enhancement.`),

        // BIBLIOGRAPHY
        h1('14. Bibliography (APA Style)'),
        p('Mozilla Developer Network. (n.d.). Web technology for developers. https://developer.mozilla.org/'),
        p('Next.js Documentation. (n.d.). https://nextjs.org/docs'),
        p('Express.js Documentation. (n.d.). https://expressjs.com/'),
        p('Oracle. (n.d.). MySQL 8.0 reference manual. https://dev.mysql.com/doc/'),
        p('Redux Toolkit Documentation. (n.d.). https://redux-toolkit.js.org/'),
        p('Chandigarh University, Centre for Distance & Online Education. (n.d.). Guidelines for Major Project (23ONMCR-753).'),

        blank(), blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: '— End of Report Soft Copy —', italics: true, size: 22 })],
        }),
        blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: 'Source code: ', size: 20 }),
            new ExternalHyperlink({
              children: [new TextRun({ text: GITHUB_URL, color: '0563C1', underline: {}, size: 20 })],
              link: GITHUB_URL,
            }),
          ],
        }),
      ],
    },
  ],
});

async function main() {
  const outDir = path.join(__dirname, '..');
  const outPath = path.join(outDir, `${STUDENT_NAME.replace(/\s+/g, '_')}_${COURSE_CODE}_Major_Project.docx`);
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outPath, buffer);
  // Also copy into project docs folder
  const docsDir = path.join(__dirname);
  if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
  const projectCopy = path.join(docsDir, `${STUDENT_NAME.replace(/\s+/g, '_')}_${COURSE_CODE}_Major_Project.docx`);
  fs.writeFileSync(projectCopy, buffer);
  console.log('Created:', outPath);
  console.log('Created:', projectCopy);
  console.log('GitHub URL used:', GITHUB_URL);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
