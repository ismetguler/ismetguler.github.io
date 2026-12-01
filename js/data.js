// All site content lives here — the 3D garage and the classic view both render from it.

export const PROFILE = {
  name: 'İsmet Güler',
  role: 'Computer Engineering student',
  line: 'I like building things people actually use.',
  location: 'Kayseri, Türkiye',
  email: 'gulerrismet@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ismet-g%C3%BCler-0b7ba8351/',
  github: 'https://github.com/IsmetGuler',
  cv: { en: 'assets/cv/Ismet_Guler_CV_EN.pdf', tr: 'assets/cv/Ismet_Guler_CV_TR.pdf' },
  about: [
    'I am a 3rd-year Computer Engineering student at Erciyes University. With a partner, I built an ERP system that an auto repair shop now uses every day, and I published a geography game on Google Play.',
    'I also worked at the university’s Computer Research Center as part of a student program and was on the software team of a TEKNOFEST rocket club.',
    'Right now I am learning Java backend development.',
  ],
  facts: [
    ['Daily', 'ERP in use at a real shop'],
    ['1,000+', 'installs of Şehir Ustası'],
    ['3rd year', 'Computer Engineering'],
    ['B2', 'English'],
  ],
  services: [
    ['Learning Java backend', 'Working through Java, OOP, SQL and then Spring Boot, writing the code myself.'],
    ['Maintaining the ERP', 'Fixing issues, adding small features and keeping the shop’s system running.'],
    ['Embedded projects', 'Small C projects on STM32 and Raspberry Pi Pico boards.'],
  ],
};

export const PROJECTS = [
  {
    id: 'oto-servis-erp', car: 'truck', color: '#2a63ff', plate: '38 ERP 001',
    name: 'Oto Servis ERP', lang: 'tr', model: 'Service pickup',
    status: 'In use every day at an auto repair shop',
    tag: 'The system an auto repair shop in Ankara runs on.',
    desc: 'A web-based ERP for an auto repair shop, built in a two-person team. It covers vehicle intake, work orders, stock, customer accounts, invoicing and reports. We moved the shop’s old customer and vehicle records from an MS Access database into PostgreSQL. I talked with the shop staff to understand what they needed, and I handle deployment and maintenance.',
    specs: [['41', 'database tables'], ['30+', 'reports'], ['844', 'vehicles migrated']],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    link: ['GitHub', 'https://github.com/ismetguler/oto-servis-erp'],
  },
  {
    id: 'sehir-ustasi', car: 'suv', color: '#7d9a45', plate: '38 SU 002',
    name: 'Şehir Ustası', lang: 'tr', model: 'Overlander 4×4',
    status: 'On Google Play · 1,000+ installs',
    tag: 'A geography game about the 81 provinces of Türkiye.',
    desc: 'An Android geography quiz game for the 81 provinces of Türkiye, with map, photo, licence plate and daily modes. I published it on Google Play myself and it passed 1,000 installs.',
    specs: [['1,000+', 'installs'], ['81', 'provinces'], ['4', 'game modes']],
    stack: ['Kotlin', 'Firebase', 'Android'],
    link: ['Google Play', 'https://play.google.com/store/apps/details?id=com.ismetguler.sehirtahmin'],
  },
  {
    id: 'rocket-avionics', car: 'rocket', color: '#ff6a1f', plate: '38 RKT 003',
    name: 'Rocket Avionics', model: 'Streamliner', rev: 'Ignite', horn: 'Burst',
    status: 'Embedded · TEKNOFEST rocket team',
    tag: 'Software team of a university rocket club.',
    desc: 'I was on the software team of the Arfesa rocket club for TEKNOFEST. I worked on reading sensor data over SPI and I²C on an STM32 board and on testing the communication between the boards.',
    specs: [['STM32', 'flight board'], ['SPI · I²C · UART', 'protocols'], ['C', 'language']],
    stack: ['C', 'STM32', 'SPI', 'I²C', 'UART'],
    link: ['GitHub', 'https://github.com/IsmetGuler/arfesa-haberlesme-test-case-study'],
  },
  {
    id: 'notification-api', car: 'van', color: '#19c6b3', plate: '38 API 004',
    name: 'Notification API', model: 'Signal van', rev: 'Send a ping',
    status: 'Backend · university computer center',
    tag: 'Announcements and push notifications for university apps.',
    desc: 'A small REST API for announcements and push notifications, made during the student program at Erciyes University’s Computer Research Center (BAUM).',
    specs: [['REST', 'API'], ['BAUM', 'Erciyes University'], ['Push', 'notifications']],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Firebase Cloud Messaging'],
    link: ['GitHub', 'https://github.com/IsmetGuler/Bilgi_Islem_Bildirim_API'],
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
  ['Computer Engineering, 3rd year', 'Erciyes University', '2023 – present · GPA 3.19 / 4.00', 'Courses in programming, data structures, algorithms and software engineering.'],
  ['Freelance Developer (two-person team)', 'Oto Servis ERP, auto repair shop, Ankara', 'Aug 2026 – present', 'Built a web-based ERP for the shop with a partner. In daily use since September 2026. I gathered the requirements with the staff and I take care of deployment and maintenance.'],
  ['Student Program', 'Erciyes University Computer Research Center (BAUM) · İŞKUR', 'Nov 2025 – Jun 2026', 'Made a REST API for announcements and push notifications, and helped the technical team with inventory and user support.'],
  ['Software Team Member', 'Arfesa Rocket Club, TEKNOFEST', 'Sep 2025 – Jun 2026', 'Worked on reading sensor data over SPI and I²C on an STM32 board.'],
];

export const SKILLS = [
  ['Languages', ['C', 'Java', 'C#']],
  ['Used in my projects', ['Next.js', 'PostgreSQL', 'Prisma', 'Node.js', 'Firebase', 'Kotlin', 'Flutter']],
  ['Embedded', ['STM32', 'SPI', 'I²C', 'UART']],
  ['Tools', ['Git', 'GitHub', 'IntelliJ IDEA', 'Android Studio', 'VS Code']],
  ['Learning now', ['Java OOP', 'SQL', 'Spring Boot']],
];
