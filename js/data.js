// All site content lives here — the 3D garage and the classic view both render from it.

export const PROFILE = {
  name: 'İsmet Güler',
  role: 'Computer Engineering student',
  line: 'I like building things people actually use.',
  location: 'Kayseri, Türkiye',
  email: 'gulerrismet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ismetguler',
  github: 'https://github.com/IsmetGuler',
  cv: { en: 'assets/cv/Ismet_Guler_CV_EN.pdf', tr: 'assets/cv/Ismet_Guler_CV_TR.pdf' },
  about: [
    'I am a 3rd-year Computer Engineering student at Erciyes University. I built an ERP system that an auto repair shop uses every day, and I published a geography game on Google Play.',
    'Since December 2026 I work part-time as a software developer at PROAX. Before that I was on the software team of a TEKNOFEST rocket team.',
  ],
  facts: [
    ['Daily', 'ERP in use at a real shop'],
    ['2,000+', 'installs of Şehir Ustası'],
    ['3rd year', 'Computer Engineering'],
    ['3.19', 'GPA out of 4.00'],
  ],
  services: [
    ['Working at PROAX', 'Part-time software developer, working on a customer support ticket app.'],
    ['Maintaining the ERP', 'Fixing issues and adding small features for the shop.'],
  ],
};

export const PROJECTS = [
  {
    id: 'oto-servis-erp', car: 'truck', color: '#2a63ff', plate: '38 ERP 001',
    name: 'Oto Servis ERP', lang: 'tr', model: 'Service pickup',
    status: 'In use every day at an auto repair shop',
    tag: 'The system an auto repair shop in Ankara runs on.',
    desc: 'A web-based ERP I built for an auto repair shop. It covers vehicle intake, work orders, stock, customer accounts, invoicing and reports. I moved the shop’s old customer and vehicle records from an MS Access database into PostgreSQL. I ran the project end to end, from database design to deployment, and I handle maintenance.',
    specs: [['41', 'database tables'], ['30+', 'reports'], ['844', 'vehicles migrated']],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    link: ['GitHub', 'https://github.com/ismetguler/oto-servis-erp'],
  },
  {
    id: 'sehir-ustasi', car: 'suv', color: '#7d9a45', plate: '38 SU 002',
    name: 'Şehir Ustası', lang: 'tr', model: 'Overlander 4×4',
    status: 'On Google Play · 2,000+ installs',
    tag: 'A geography game about the 81 provinces of Türkiye.',
    desc: 'An Android geography quiz game for the 81 provinces of Türkiye, with map, photo, license plate and daily modes. I published it on Google Play myself and it passed 2,000 installs.',
    specs: [['2,000+', 'installs'], ['81', 'provinces'], ['4', 'game modes']],
    stack: ['Kotlin', 'Firebase', 'Android'],
    link: ['Google Play', 'https://play.google.com/store/apps/details?id=com.ismetguler.sehirtahmin'],
  },
  {
    id: 'rocket-avionics', car: 'rocket', color: '#ff6a1f', plate: '38 RKT 003',
    name: 'Rocket Avionics', model: 'Streamliner', rev: 'Ignite', horn: 'Burst',
    status: 'Embedded · TEKNOFEST rocket team',
    tag: 'Software team of a TEKNOFEST rocket team.',
    desc: 'I was on the software team of the Arfesa rocket team for TEKNOFEST. I worked on reading sensor data over SPI and I²C on an STM32 board and on testing the communication between the boards.',
    specs: [['STM32', 'flight board'], ['SPI · I²C · UART', 'protocols'], ['C', 'language']],
    stack: ['C', 'STM32', 'SPI', 'I²C', 'UART'],
    link: ['GitHub', 'https://github.com/IsmetGuler/arfesa-haberlesme-test-case-study'],
  },
  {
    id: 'stock-tracking', car: 'van', color: '#19c6b3', plate: '38 STK 004',
    name: 'Stock Tracking', model: 'Warehouse van',
    status: 'Team project of 8 · delivered to a factory',
    tag: 'Fabric warehouse stock for a furniture factory.',
    desc: 'A web and mobile stock tracking system we built as a team of 8 for a furniture factory. Warehouse staff scan QR codes on a phone, managers follow stock and reports on the web. I was on the backend team: REST APIs for fabrics, suppliers, alerts and barcode search, and the undo feature for wrong stock entries. The repo is private.',
    specs: [['8', 'person team'], ['Web + mobile', 'one system'], ['QR', 'stock in and out']],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Flutter'],
  },
  {
    id: 'directo', car: 'hatch', color: '#ffc21a', plate: '38 DR 005',
    name: 'Directo', model: 'Pocket hatch',
    status: 'Web app · PWA',
    tag: 'Message a number on WhatsApp without saving it.',
    desc: 'A small web app that opens a WhatsApp chat with any number, so you don’t have to save it to your contacts first. Works in the browser and can be installed as a PWA.',
    specs: [['No', 'contact saving'], ['PWA', 'installable'], ['Web', 'runs anywhere']],
    stack: ['Flutter Web', 'PWA'],
    link: ['GitHub', 'https://github.com/IsmetGuler/directo'],
  },
];

export const EXPERIENCE = [
  ['Part-time Software Developer', 'PROAX, Microsoft Dynamics 365 partner', 'Dec 2026 – present', 'Built and deployed a customer support ticket app with role-based access, SLA tracking, file uploads and email notifications.'],
  ['Software Team Member', 'Arfesa Rocket Team, TEKNOFEST Rocket Competition', 'Sep 2025 – Jun 2026', 'Worked in C on reading sensor data over SPI and I²C on an STM32 board.'],
  ['Computer Engineering, 3rd year', 'Erciyes University', '2023 – present · GPA 3.19 / 4.00', 'B.Sc. in Computer Engineering, Kayseri.'],
];

export const SKILLS = [
  ['Languages', ['TypeScript', 'SQL', 'Kotlin', 'Java', 'C']],
  ['Concepts', ['OOP', 'REST APIs', 'CI/CD']],
  ['Backend', ['Node.js', 'Next.js', 'Prisma']],
  ['Databases', ['PostgreSQL', 'Cloud Firestore']],
  ['Tools', ['Git', 'GitHub', 'Google Cloud Run', 'Android Studio']],
  ['Spoken languages', ['Turkish (native)', 'English (intermediate)']],
];
