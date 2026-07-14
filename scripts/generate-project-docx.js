const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ExternalHyperlink, LevelFormat, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType } = require('docx');
const fs = require('fs');
const path = require('path');

const GITHUB_URL = process.env.GITHUB_URL || 'https://github.com/vinayaknolastname/project';
const STUDENT_NAME = process.env.STUDENT_NAME || 'Vinayak';
const COURSE_CODE = '23ONMCR-753';
const PROJECT_TITLE = 'Cartingo: A Multi-Vendor E-Commerce Web Application';

const thin = { style: BorderStyle.SINGLE, size: 4, color: '666666' };
const borders = { top: thin, bottom: thin, left: thin, right: thin };

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 200 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 280, after: 160 } });
}
function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 120 } });
}
function p(...runs) {
  return new Paragraph({
    children: runs.map((r) => (typeof r === 'string' ? new TextRun({ text: r, font: 'Times New Roman', size: 24 }) : r)),
    spacing: { after: 140, line: 360 },
    alignment: AlignmentType.JUSTIFIED,
  });
}
function bullet(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Times New Roman', size: 24 })],
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 80, line: 360 },
  });
}
function numbered(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Times New Roman', size: 24 })],
    numbering: { reference: 'numbers', level: 0 },
    spacing: { after: 80, line: 360 },
  });
}
function blank() {
  return new Paragraph({ text: '', spacing: { after: 100 } });
}
function mono(...lines) {
  return lines.map(
    (line) =>
      new Paragraph({
        children: [new TextRun({ text: line || ' ', font: 'Courier New', size: 16 })],
        spacing: { after: 40, line: 240 },
      })
  );
}
function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 200 },
    children: [new TextRun({ text, italics: true, size: 20, font: 'Times New Roman' })],
  });
}
function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: { size: opts.width || 2340, type: WidthType.DXA },
    shading: opts.header ? { type: ShadingType.CLEAR, fill: 'E8EEF5' } : undefined,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: !!opts.header,
            font: 'Times New Roman',
            size: opts.header ? 20 : 18,
          }),
        ],
        spacing: { before: 60, after: 60 },
      }),
    ],
  });
}
function simpleTable(headers, rows) {
  const colW = Math.floor(9000 / headers.length);
  return new Table({
    width: { size: 9000, type: WidthType.DXA },
    rows: [
      new TableRow({ children: headers.map((h) => cell(h, { header: true, width: colW })) }),
      ...rows.map((r) => new TableRow({ children: r.map((c) => cell(String(c), { width: colW })) })),
    ],
  });
}

const doc = new Document({
  styles: {
    default: { document: { styles: [{ id: 'Normal', run: { font: 'Times New Roman', size: 24 } }] } },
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
      {
        id: 'Heading3',
        name: 'Heading 3',
        basedOn: 'Normal',
        next: 'Normal',
        quickStyle: true,
        run: { size: 24, bold: true, font: 'Times New Roman' },
        paragraph: { spacing: { before: 200, after: 120 } },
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
        page: { margin: { top: 1440, bottom: 1440, left: 1800, right: 1800 } },
      },
      children: [
        blank(), blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 160 },
          children: [new TextRun({ text: 'CENTRE FOR DISTANCE & ONLINE EDUCATION', bold: true, size: 28, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 360 },
          children: [new TextRun({ text: 'CHANDIGARH UNIVERSITY', bold: true, size: 32, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 160 },
          children: [new TextRun({ text: 'MAJOR PROJECT REPORT', bold: true, size: 30, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 360 },
          children: [new TextRun({ text: `(Course Code: ${COURSE_CODE})`, size: 24, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: 'Submitted in partial fulfilment of the requirements for the award of', size: 22, italics: true, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 360 },
          children: [new TextRun({ text: 'Master of Computer Applications (MCA)', bold: true, size: 26, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 },
          children: [new TextRun({ text: 'Project Title', size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 360 },
          children: [new TextRun({ text: PROJECT_TITLE, bold: true, size: 28, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: 'Submitted by', size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: STUDENT_NAME, bold: true, size: 26, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: 'Fourth Semester | Academic Year 2025–26', size: 22, font: 'Times New Roman' })],
        }),
        blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [new TextRun({ text: 'Project Source Code (GitHub)', bold: true, size: 22, font: 'Times New Roman' })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [
            new ExternalHyperlink({
              children: [new TextRun({ text: GITHUB_URL, color: '0563C1', underline: {}, size: 22, font: 'Times New Roman' })],
              link: GITHUB_URL,
            }),
          ],
        }),

        h1('1. Declaration'),
        p(`I hereby declare that the major project titled “${PROJECT_TITLE}” submitted for the course ${COURSE_CODE} is my original individual work prepared under the guidelines of Centre for Distance & Online Education, Chandigarh University. The contents of this report and the source code available on GitHub are submitted for evaluation of the MCA Major Project.`),
        p(new TextRun({ text: `Name: ${STUDENT_NAME}`, bold: true, font: 'Times New Roman', size: 24 })),
        p('Date: _______________     Signature: _______________'),

        h1('2. Acknowledgement'),
        p('I thank Chandigarh University (CDOE) for providing the opportunity to complete this major project. Guidance related to software engineering, database design, and full-stack web development helped me convert academic concepts into a working multi-vendor e-commerce system. I also acknowledge Node.js, Next.js, Express.js, MySQL, and related open technologies used to build the prototype.'),

        h1('3. Abstract'),
        p(`${PROJECT_TITLE} is a full-stack multi-vendor e-commerce web application developed for MCA Fourth Semester Major Project (${COURSE_CODE}). Customers can browse products, manage cart/addresses, apply coupons, place orders, and rate products. Store owners manage catalog and orders. Administrators approve stores, manage coupons, and monitor dashboards.`),
        p('The system is implemented using a three-tier architecture: Next.js frontend, Express REST backend, and MySQL RDBMS. This report describes objectives, resources, SDLC, architecture, process flows, database design, implementation, testing, and conclusions.'),
        p(new TextRun({ text: 'Keywords: ', bold: true, font: 'Times New Roman', size: 24 }), 'E-Commerce, Multi-Vendor Marketplace, Next.js, Node.js, Express, MySQL, Architecture, SDLC, MCA'),

        h1('4. Project Source Code (GitHub Link)'),
        p('The complete project source code (frontend, backend, database schema, and seed scripts) is hosted on GitHub:'),
        blank(),
        new Paragraph({
          spacing: { after: 160, line: 360 },
          children: [
            new TextRun({ text: 'GitHub Repository: ', bold: true, font: 'Times New Roman', size: 24 }),
            new ExternalHyperlink({
              children: [new TextRun({ text: GITHUB_URL, color: '0563C1', underline: {}, font: 'Times New Roman', size: 24 })],
              link: GITHUB_URL,
            }),
          ],
        }),
        new Paragraph({
          spacing: { after: 140 },
          children: [new TextRun({ text: `git clone ${GITHUB_URL}.git`, font: 'Courier New', size: 20 })],
        }),
        p('Examiners and evaluators can open the above link to review source code, API routes, MySQL schema, and run instructions.'),

        h1('5. Introduction'),
        h2('5.1 Problem Statement'),
        p('Single-store e-commerce systems do not efficiently support multiple independent sellers on one platform. A multi-vendor marketplace is required where sellers register stores, publish products, and process orders, while an admin verifies sellers and manages coupons and analytics.'),
        h2('5.2 Objectives'),
        bullet('Develop a multi-vendor e-commerce web application using modern technologies.'),
        bullet('Provide Customer, Store Owner, and Admin modules.'),
        bullet('Persist business data in MySQL RDBMS.'),
        bullet('Expose operations through a Node.js Express REST API.'),
        bullet('Document architecture, flows, and implementation for university evaluation.'),
        h2('5.3 Broad Areas'),
        bullet('Database Management Systems'),
        bullet('Software Engineering'),
        bullet('Application Development Technologies'),
        bullet('Computer Communication & Networking (HTTP/REST over TCP-IP)'),

        h1('6. Resources Required'),
        h2('6.1 Hardware'),
        bullet('Processor: Pentium-IV or above'),
        bullet('RAM: Minimum 2 GB (8 GB recommended)'),
        bullet('Hard Disk: Minimum 40 GB free space'),
        bullet('Standard display/graphics interface'),
        h2('6.2 Software'),
        simpleTable(
          ['Category', 'Technology'],
          [
            ['Front-end / IDE', 'VS Code, Next.js 15, React 19, Tailwind CSS'],
            ['Coding Language', 'JavaScript'],
            ['Backend', 'Node.js + Express.js'],
            ['RDBMS', 'MySQL 8 (mysql2)'],
            ['State Management', 'Redux Toolkit'],
            ['OS', 'Windows 10 / macOS / Linux'],
            ['Tools', 'Docker, npm, Git, GitHub'],
          ]
        ),
        blank(),

        h1('7. SDLC of the Project'),
        h2('7.1 Identification Phase'),
        p('Problem, tools, and resource requirements were identified. Synopsis covered title, objective, and hardware/software requirements.'),
        h2('7.2 Development Phase'),
        p('Includes requirement analysis, architecture design, ER modeling, API design, coding, integration of frontend with MySQL-backed APIs, and seeding demo data.'),
        h2('7.3 Documentation & Evaluation Phase'),
        p('Report, GitHub source submission, and demonstration material prepared for internal/external viva as per 23ONMCR-753.'),

        // ============ ARCHITECTURE HEAVY SECTION ============
        h1('8. System Architecture & Design'),
        h2('8.1 Three-Tier Architecture'),
        p('Cartingo follows a classic three-tier architecture that separates user interface, business logic, and data storage. This improves maintainability, scalability, and clarity for academic demonstration.'),
        ...mono(
          '+--------------------------------------------------------------+',
          '|                 PRESENTATION TIER (UI)                       |',
          '|   Next.js + React + Redux Toolkit + Tailwind CSS             |',
          '|   Port: 3000                                                 |',
          '+-----------------------------+--------------------------------+',
          '                              |  HTTP REST JSON',
          '                              v',
          '+--------------------------------------------------------------+',
          '|                 APPLICATION TIER (API)                       |',
          '|   Node.js + Express.js REST Controllers                      |',
          '|   Port: 5000                                                 |',
          '+-----------------------------+--------------------------------+',
          '                              |  SQL via mysql2 pool',
          '                              v',
          '+--------------------------------------------------------------+',
          '|                 DATA TIER (RDBMS)                            |',
          '|   MySQL 8 Database: gocart                                   |',
          '|   Port: 3306                                                 |',
          '+--------------------------------------------------------------+'
        ),
        caption('Figure 1: Three-Tier System Architecture'),

        h2('8.2 High-Level Component Diagram'),
        ...mono(
          ' [Customer Browser]     [Store Dashboard]     [Admin Panel]',
          '         \\                    |                    /',
          '          \\                   |                   /',
          '           +--------- Next.js Frontend ----------+',
          '                         |',
          '                         | fetch(/api/...)',
          '                         v',
          '              +----------------------+',
          '              |   Express API Server |',
          '              | products stores      |',
          '              | orders  coupons      |',
          '              | addresses ratings    |',
          '              | dashboard            |',
          '              +----------+-----------+',
          '                         |',
          '                         v',
          '              +----------------------+',
          '              | MySQL (8 tables)     |',
          '              +----------------------+'
        ),
        caption('Figure 2: Component Interaction Overview'),

        h2('8.3 Layer Responsibilities'),
        simpleTable(
          ['Layer', 'Responsibility'],
          [
            ['Presentation', 'Pages, forms, cart UI, dashboards, client validation'],
            ['Application', 'REST endpoints, business rules, validation, aggregation'],
            ['Data', 'Persistent storage, relations, integrity via FK constraints'],
          ]
        ),
        blank(),

        h2('8.4 Actor / Use-Case Overview'),
        p('The system has three primary actors. Each actor interacts with a distinct set of use cases.'),
        simpleTable(
          ['Actor', 'Key Use Cases'],
          [
            ['Customer', 'Browse shop, view product, manage cart, add address, apply coupon, place order, rate product'],
            ['Store Owner', 'Create store request, add product, manage stock, view/update orders, view earnings'],
            ['Admin', 'Approve/reject stores, activate stores, manage coupons, view analytics dashboard'],
          ]
        ),
        blank(),
        ...mono(
          '                 +----------------+',
          '                 |    Customer    |',
          '                 +--------+-------+',
          '                          | Browse / Cart / Order / Rate',
          '                          v',
          '  +--------------+   +----+-----+---+   +-------------+',
          '  | Store Owner  +-->|  Cartingo    |<--+    Admin    |',
          '  +--------------+   |  Platform    |   +-------------+',
          '   Manage Products   +--------------+    Approve Store',
          '   Process Orders                        Manage Coupons'
        ),
        caption('Figure 3: Actors interacting with the Cartingo platform'),

        h2('8.5 Level-0 Context Diagram (DFD Style)'),
        p('At the highest level, external entities exchange information with the Cartingo system.'),
        ...mono(
          '  [Customer] ---- orders, reviews ----\\',
          '                                       \\',
          '  [Store Owner] -- products/orders ---->+----( Cartingo System )----> [MySQL DB]',
          '                                       /',
          '  [Admin] ----- approvals/coupons ----/'
        ),
        caption('Figure 4: Context-level data flow'),

        h2('8.6 Level-1 Process Flow'),
        numbered('Product Discovery Process — search/browse products from approved active stores.'),
        numbered('Cart & Checkout Process — manage quantities, address, coupon, payment method.'),
        numbered('Order Management Process — create order headers/items and update status.'),
        numbered('Store Lifecycle Process — submit store → pending → approve/reject → activate.'),
        numbered('Promotion Process — create/validate/delete coupon codes.'),
        numbered('Feedback Process — submit and display product ratings/reviews.'),

        h2('8.7 Purchase Flow (Sequence)'),
        p('The complete customer purchase journey is shown below:'),
        ...mono(
          'Customer        Frontend         API Server          MySQL',
          '   |               |                 |                 |',
          '   |--open shop--->|                 |                 |',
          '   |               |--GET /products->|                 |',
          '   |               |                 |--SELECT-------->|',
          '   |               |<--JSON list-----|<--rows----------|',
          '   |--add to cart->| (Redux local)   |                 |',
          '   |--checkout---->|                 |                 |',
          '   |--apply coupon>|--GET /coupons/X>|--SELECT-------->|',
          '   |--place order->|--POST /orders-->|--INSERT order-->|',
          '   |               |                 |--INSERT items-->|',
          '   |<--order OK----|<--201 JSON------|                 |',
          '   |--view orders->|--GET /orders--->|--JOIN SELECT--->|'
        ),
        caption('Figure 5: Sequence flow for browsing and placing an order'),

        h2('8.8 Store Approval Flow'),
        ...mono(
          'Seller                System                 Admin',
          '  |                     |                      |',
          '  |--submit store------>| status=pending       |',
          '  |                     |--------------------->| list pending',
          '  |                     |<--approve/reject-----|',
          '  |                     | update status/active |',
          '  |<--can sell if OK----|                      |'
        ),
        caption('Figure 6: Store onboarding and admin approval workflow'),

        h2('8.9 Order Status Lifecycle'),
        ...mono(
          'ORDER_PLACED --> PROCESSING --> SHIPPED --> DELIVERED'
        ),
        caption('Figure 7: Order status state transitions (managed by store dashboard)'),

        h2('8.10 Database ER Design'),
        p('MySQL tables and relationships are designed with foreign keys to maintain referential integrity.'),
        simpleTable(
          ['Table', 'Purpose', 'Key Relations'],
          [
            ['users', 'User accounts', 'Referenced by stores, orders, ratings, addresses'],
            ['stores', 'Seller shops', 'users (owner), products, orders'],
            ['products', 'Catalog items', 'stores (owner store), order_items, ratings'],
            ['addresses', 'Delivery address', 'users, orders'],
            ['coupons', 'Discount codes', 'Referenced by orders via coupon_code'],
            ['orders', 'Order header', 'users, stores, addresses, order_items'],
            ['order_items', 'Order lines', 'orders, products'],
            ['ratings', 'Reviews', 'products, users'],
          ]
        ),
        blank(),
        ...mono(
          'users 1──* stores 1──* products 1──* ratings',
          '  │                      │',
          '  │                      └──* order_items *──1 orders',
          '  └──* addresses 1──────────────┘',
          'coupons (code) ───────────── referenced by orders.coupon_code'
        ),
        caption('Figure 8: Entity-relationship overview'),

        h2('8.11 Folder / Module Structure'),
        simpleTable(
          ['Path', 'Description'],
          [
            ['app/(public)/', 'Customer pages: home, shop, cart, orders, create-store'],
            ['app/store/', 'Seller dashboard pages'],
            ['app/admin/', 'Admin dashboard pages'],
            ['components/', 'Reusable UI components'],
            ['lib/api.js', 'Frontend API client'],
            ['server/', 'Express backend'],
            ['server/routes/', 'REST route modules'],
            ['server/schema.sql', 'MySQL table definitions'],
            ['server/scripts/', 'DB init and seed scripts'],
          ]
        ),
        blank(),

        h1('9. Coding & Implementation'),
        h2('9.1 Frontend'),
        p('Next.js App Router renders customer and dashboard experiences. After page load, DataBootstrap fetches products and addresses from the API into Redux. Cart operations remain client-side for quick UX, while durable data is always written to MySQL through the API.'),
        h2('9.2 Backend'),
        p('Express exposes REST resources under /api. mysql2 connection pooling is used for efficient database access. Schema and seed scripts create tables and demo records for viva demonstration.'),
        h2('9.3 Important APIs'),
        bullet('GET/POST /api/products — list/add products; PATCH /api/products/:id/stock'),
        bullet('GET/POST /api/stores — list/create stores; PATCH status/active'),
        bullet('GET/POST /api/orders — list/place orders; PATCH status'),
        bullet('GET/POST/DELETE /api/coupons — coupon management'),
        bullet('GET/POST /api/addresses — address book'),
        bullet('GET/POST /api/ratings — product reviews'),
        bullet('GET /api/dashboard/admin and /api/dashboard/store — analytics'),

        h1('10. How to Run'),
        numbered(`Clone: git clone ${GITHUB_URL}.git`),
        numbered('Start MySQL: npm run db:up'),
        numbered('Create + seed tables: npm run db:init && npm run db:seed'),
        numbered('Start API: npm run dev:server  → http://localhost:5000'),
        numbered('Start UI: npm run dev  → http://localhost:3000'),
        p(new TextRun({ text: 'Demo coupons: ', bold: true, font: 'Times New Roman', size: 24 }), 'OFF20, NEW20, OFF10'),
        p(new TextRun({ text: 'DB (Docker): ', bold: true, font: 'Times New Roman', size: 24 }), '127.0.0.1 / gocart / gocart / gocart123'),
        p(new TextRun({ text: 'Useful routes: ', bold: true, font: 'Times New Roman', size: 24 }), 'Customer `/` `/shop` `/cart` `/orders` | Store `/store` | Admin `/admin`'),

        h1('11. Testing'),
        bullet('API tests: products listing, store approval, coupon CRUD.'),
        bullet('Functional tests: cart, address, coupon apply, place order, order status update.'),
        bullet('Dashboard verification using seeded sample orders/revenue.'),
        bullet('UI checks on customer/store/admin modules for desktop and mobile widths.'),

        h1('12. Applications & Future Scope'),
        p('Cartingo can be extended into campus marketplaces or SME multi-seller platforms. Future work may include JWT authentication, payment gateway integration, image upload pipeline, notifications, and cloud deployment (AWS/Vercel).'),

        h1('13. Conclusion'),
        p(`The project “${PROJECT_TITLE}” successfully demonstrates full-stack development with clear architecture, process flows, and MySQL-backed persistence. It meets MCA major project expectations for practical application development, RDBMS usage, and documentation. Source code is available at GitHub for evaluation.`),
        new Paragraph({
          spacing: { after: 160 },
          children: [
            new TextRun({ text: 'Repository: ', bold: true, font: 'Times New Roman', size: 24 }),
            new ExternalHyperlink({
              children: [new TextRun({ text: GITHUB_URL, color: '0563C1', underline: {}, font: 'Times New Roman', size: 24 })],
              link: GITHUB_URL,
            }),
          ],
        }),

        h1('14. Bibliography (APA Style)'),
        p('Chandigarh University, Centre for Distance & Online Education. (n.d.). Guidelines for Major Project (23ONMCR-753).'),
        p('Express.js. (n.d.). Fast, unopinionated, minimalist web framework for Node.js. https://expressjs.com/'),
        p('Mozilla Developer Network. (n.d.). Web technology for developers. https://developer.mozilla.org/'),
        p('Next.js. (n.d.). Documentation. https://nextjs.org/docs'),
        p('Oracle. (n.d.). MySQL 8.0 reference manual. https://dev.mysql.com/doc/'),
        p('Redux Toolkit. (n.d.). Official documentation. https://redux-toolkit.js.org/'),

        blank(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: '— End of Soft Copy —', italics: true, size: 22, font: 'Times New Roman' })],
        }),
      ],
    },
  ],
});

async function main() {
  const buffer = await Packer.toBuffer(doc);
  const docsDir = path.join(__dirname, '..', 'docs');
  fs.mkdirSync(docsDir, { recursive: true });
  const fileName = `${STUDENT_NAME.replace(/\s+/g, '_')}_${COURSE_CODE}_Major_Project.docx`;
  const projectPath = path.join(docsDir, fileName);
  const rootPath = path.join(__dirname, '..', '..', fileName);
  fs.writeFileSync(projectPath, buffer);
  fs.writeFileSync(rootPath, buffer);
  console.log('Created:', projectPath);
  console.log('Created:', rootPath);
  console.log('GitHub URL:', GITHUB_URL);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
