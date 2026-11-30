/**
 * Portfolio Data & Configuration for Bea Soleta
 * ---------------------------------------------
 * Edit this file in VS Code to customize projects, certificates,
 * tech stack items, testimonials, and contact details.
 *
 * IMAGE PLACEHOLDER GUIDE:
 * All local images live in `frontend/public/assets/images/`
 * and are referenced as `/assets/images/<filename>`.
 * Replace any placeholder file with Bea's real photo using the same filename.
 */

export const PROFILE = {
  brandMark: 'BEA SOLETA.',
  monogram: 'BS',
  name: 'Bea Soleta',
  role: '4th-Year BSIT Student (Major in Software Development) & Team Programmer / Capstone Developer',
  shortRole: 'Software Developer & Capstone Programmer',
  location: 'Pangi, Gasan, Marinduque, Philippines',
  institution: 'Marinduque State University (MarSU)',
  availability:
    'Available for Capstone, Internship & Junior Dev Opportunities • MarSU BSIT 4th Year',
  bio: `My name is Bea Dolor Soleta, a fourth-year Bachelor of Science in Information Technology (BSIT) student majoring in Software Development at Marinduque State University, from Pangi, Gasan, Marinduque. I currently serve as a Programmer and Lead Programmer of our capstone development team, where I contribute to designing, developing, and implementing software solutions.',
I am passionate about technology and continuously strive to enhance my skills in software development, programming, and UI/UX design. I am eager to learn, grow professionally, and gain hands-on industry experience. My goal is to transform practical ideas into innovative, efficient, and user-friendly software solutions while continuously developing my technical and problem-solving abilities`,
  // Hero portrait / visual slot
  heroImage: '/assets/images/PROFILE_KO-removebg-preview.png',
  heroImageAlt: 'Bea Soleta — 4th-Year BSIT Software Development Student',
  portraitHighlights: [
    {
      id: 'capstone',
      label: 'Capstone Programmer',
      title: 'Lead Capstone Programmer',
      detail: 'Architecting full-stack systems, databases & clean APIs.',
    },
    {
      id: 'marsu',
      label: 'BSIT 4th Year • MarSU',
      title: 'Marinduque State University',
      detail: 'BSIT Major in Software Development • Pangi, Gasan, Marinduque.',
    },
    {
      id: 'uiux',
      label: 'Code & UI Design',
      title: 'Full-Stack & UI/UX Craft',
      detail: 'Turning practical ideas into user-friendly software solutions.',
    },
  ],
  email: 'soletabea@example.com',
  github: 'https://github.com/Bea1005',
  facebook: 'https://www.facebook.com/bea.soleta.50',
  instagram: 'https://www.instagram.com/bea.soleta',
  x: 'https://x.com/beasoleta',
  tiktok: 'https://www.tiktok.com/@beasoleta',
  telegram: 'https://t.me/beasoleta',
  contact: '09512427461 / 09162762586',
  linkedin: 'https://linkedin.com/in/BeaSoleta',
};

/**
 * Direct Contact & Social Media Links
 * Update each `href` below with Bea's real profile URL or email address.
 */
export const CONTACT_LINKS = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Bea Soleta',
    href: 'https://www.facebook.com/bea.soleta.50?rdid=PARXneNHpcZohfjY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F19v1wUBQNq#', // Replace with your Facebook profile URL
    icon: 'f',
    isExternal: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@biyadingg',
    href: 'https://www.instagram.com/biyadingg/', // Replace with your Instagram profile URL
    icon: 'IG',
    isExternal: true,
  },
  {
    id: 'x',
    label: 'X',
    handle: '@beasoleta',
    href: 'https://x.com/BSoleta65498', // Replace with your X (Twitter) profile URL
    icon: '𝕏',
    isExternal: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@beading',
    href: 'https://www.tiktok.com/@_beading', // Replace with your TikTok profile URL
    icon: '♪',
    isExternal: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'soletabea@example.com',
    href: 'soletabea@gmail.com', // Replace with your real email address
    icon: '✉',
    isExternal: false,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@beadapogi',
    href: 'https://t.me/beadapogi', // Replace with your Telegram username link
    icon: '✈',
    isExternal: true,
  },
];

export const MARQUEE_HERO = [
  'SOFTWARE DEVELOPMENT',
  'CAPSTONE PROGRAMMER',
  'FULL-STACK & UI',
  'FRONTEND & BACKEND',
];

export const MARQUEE_STACK = [
  'CLEAN CODE',
  'FULL-STACK & DESIGN',
  'MERN • FIREBASE • JAVA • JAVASCRIPT',
  'FIGMA & TAILWIND CSS',
];

export const TECH_STACK = [
  {
    category: 'Frontend',
    subtitle: 'Interfaces, responsiveness & interactive UI',
    items: [
      { name: 'HTML5', level: 'Core' },
      { name: 'CSS3', level: 'Core' },
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'React', level: 'Framework' },
      { name: 'Tailwind CSS', level: 'Styling' },
      { name: 'Flutter', level: 'Mobile UI' },
      { name: 'Dart', level: 'Mobile UI' },
      
    ],
  },
  {
    category: 'Backend & Databases',
    subtitle: 'Server logic, APIs & relational/NoSQL data',
    items: [
      { name: 'Node.js / Express', level: 'MERN Full-Stack' },
      { name: 'MongoDB', level: 'NoSQL' },
      { name: 'PHP', level: 'Server-Side' },
      { name: 'MySQL', level: 'Relational DB' },
      { name: 'Java', level: 'OOP / Systems' },
        { name: 'Firebase', level: 'Backend Services' },
    { name: 'JSON', level: 'Data Interchange' },
    { name: 'Postman', level: 'API Testing' },
    
    ],
  },
  {
    category: 'Design & Collaboration Tools',
    subtitle: 'UI/UX prototyping, version control & workflow',
    items: [
      { name: 'Figma', level: 'UI/UX Design' },
      { name: 'Canva', level: 'Visuals' },
      { name: 'Git & GitHub', level: 'Version Control' },
      { name: 'VS Code', level: 'IDE' },
      { name: 'Android Studio', level: 'IDE' },
      
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Capstone & Full-Stack',
  'Web & UI',
  'Mobile App/Systems',
];

export const PROJECTS = [
  {
    id: 'capstone-project',
    featured: true,
    category: 'Capstone & Full-Stack',
    badge: 'Featured Capstone Project',
    title: 'GYMSTAT: Gymnasium and Student-Athlete Record Management System',
    role: 'TeamProgrammer',
    year: '2025 – 2026',
    // Capstone project screenshot
    image: '/assets/images/my projects/GYMSTAT.jpg',
    problem:
      'GYMSTAT is a web-based Gymnasium and Student-Athlete Record Management System for Marinduque State University that manages gymnasium scheduling, sports equipment borrowing, and student-athlete registration and requirements. It connects Admins, Coaches, and Screeners through organized record management, document validation, and monitoring workflows.',
    summary:
      'Manage schedules, track equipment, and monitor student-athlete records efficiently in one place. GYMSTAT is a full-stack web application built with React, Node.js, Express, and MongoDB, featuring role-based access control, dynamic dashboards, and responsive design for seamless user experience.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS', 'Figma'],
    liveUrl: 'https://gymstatwebbased.vercel.app/',
  },
  {
    id: 'project-2',
    featured: false,
    category: 'Capstone & Full-Stack',
    badge: 'Full-Stack Web App',
    title: 'GYMSTAT: Gymnasium and Student-Athlete Record Management System',
    role: 'Team Programmer',
    year: '2025 – 2026',
    // Capstone project screenshot
    image: '/assets/images/my projects/GYMSTAT.jpg',
    problem:
      'GYMSTAT is a web-based Gymnasium and Student-Athlete Record Management System for Marinduque State University that manages gymnasium scheduling, sports equipment borrowing, and student-athlete registration and requirements. It connects Admins, Coaches, and Screeners through organized record management, document validation, and monitoring workflows.',
    summary:
      'Manage schedules, track equipment, and monitor student-athlete records efficiently in one place. GYMSTAT is a full-stack web application built with React, Node.js, Express, and MongoDB, featuring role-based access control, dynamic dashboards, and responsive design for seamless user experience.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS', 'Figma'],
    liveUrl: 'https://gymstatwebbased.vercel.app/',
  },
  {
    id: 'project-3',
    featured: false,
    category: 'Web & UI',
    badge: 'UI/UX & Frontend',
    title: 'AMAIA WEINA BEAUTY ONLINE SHOP APPLICATION',
    role: 'UI/UX Designer / Leader',
    year: '2024',
    // Project 3 screenshot: replace frontend/public/assets/images/project-3.svg
    image: '/assets/images/my projects/AmaiAPP.jpg',
    problem:
      'Small local businesses in Marinduque need a modern, mobile-friendly digital presence to showcase productsCustomers in Marinduque have limited access to a wide variety of cosmetics, skincare, and beauty products from local suppliers. Traditional shopping can be time-consuming and inconvenient, making it difficult for customers to find and purchase their preferred beauty products.',
    summary:
      'The Beauty Product Application is a mobile platform for Marinduque residents and above to conveniently browse and purchase cosmetics, skincare, perfumes, and other beauty essentials. It also aims to promote local beauty businesses by connecting suppliers with potential customers through an accessible online shopping platform.',
    stack: ['Figma', 'Canva'],
    liveUrl: 'https://www.figma.com/proto/TeChFps1smcURXrUBhM5lB/Cosmetics-App?node-id=21-129&t=6FZ5m9cvSDeq1Gff-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A257',
    repoUrl: '#',
    videoUrl: 'https://drive.google.com/file/d/1lPkSCarOlzwOosjJKTYCuIqvnpX1DAOr/view?usp=sharing',
  },
   {
    id: 'project-4',
    featured: false,
    category: 'Web & UI',
    badge: 'UI/UX & Frontend',
    title: 'Miguelito’s Food Stall Sales TrackingSystem',
    role: 'UI/UX Designer / Frontend Developer',
    year: '2025',
    // Project 4 screenshot: replace frontend/public/assets/images/project-4.svg
    image: '/assets/images/my projects/Miguelitos.jpg',
    problem:
      'The manual recording of daily sales transactions makes monitoring and report preparation time-consuming, inefficient, and prone to human errors. The lack of automated calculations and real-time sales monitoring also makes it difficult for management to track business performance and make informed decisions.',
    summary:
      'The Sales Tracking System is a computerized application designed to simplify daily transaction recording, automate sales calculations, and generate reports. It provides centralized data storage, performance dashboards, and role-based access to improve sales monitoring, accuracy, and overall business efficiency.',
    stack: ['Figma', 'Canva', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    liveUrl: 'http://localhost/GROUP2/login.php',
    repoUrl: 'https://drive.google.com/file/d/1b5_W4KVvSIZ9zymXOxf7XHuCLXRNnaPG/view?usp=sharing',
    
  },
  {
    id: 'project-5',
    featured: false,
    category: 'Mobile App/Systems',
    badge: 'Mobile App/Systems',
    isMobileApp: true,
    title: 'Masahe: A Mobile Appointment Management System for Wellness Services',
    role: 'Team Programmer',
    year: '2025',
    // Project 4 screenshot: replace frontend/public/assets/images/project-4.svg
    image: '/assets/images/my projects/Masahe APP.jpg',
    problem:
      'Massage and wellness service providers often experience appointment delays, miscommunication, scheduling conflicts, and poor record-keeping due to manual booking processes. These challenges make appointment management inconvenient for both customers and service providers.',
    summary:
      'Masahe is an Android-based mobile application that allows users to conveniently book massage and wellness appointments, view available services, and check available time slots. It aims to simplify appointment management, reduce scheduling conflicts, and improve service efficiency and customer satisfaction.',
    stack: ['Java', 'Android SDK', 'Firebase', 'Figma', 'Canva'],
    liveUrl: '#',
    repoUrl: '#',
    // Demo video slot: e.g. '/assets/videos/project-4-demo.mp4' or an external video URL
    videoUrl: 'https://drive.google.com/file/d/1TvCK7FG8QadG3h8CCEFzoOlTRSmbenjR/view?usp=sharing',
    // Dedicated APK download slot: e.g. '/assets/downloads/inventory-pos.apk' or Google Drive/GitHub Release APK link
    apkUrl: '/assets/images/my projects/Masahe.apk',
  },
  {
    id: 'project-6',
    featured: false,
    category: 'Mobile App/Systems',
    badge: 'Mobile App/Systems',
    isMobileApp: true,
    title: 'GYMSTATO - Sports Equipment Borrowing App',
    role: 'Team Programmer',
    year: '2025',
    // Project 4 screenshot: replace frontend/public/assets/images/project-4.svg
    image: '/assets/images/my projects/GYMSTAT Mobile APP.jpg',
    problem:
      'Sports equipment borrowing system for training institutions, gymnasiums, and athletic facilities.',
    summary:
      'GYMSTATO is developed to digitize and streamline the manual equipment borrowing process in gymnasiums. The Head Coach previously struggled with tracking equipment lending, borrower records, and overdue returns using paper-based logs.',
    stack: ['Figma', 'Flutter', 'Dart', 'Firebase', 'Canva'],
    liveUrl: '#',
    repoUrl: '#',
    // Demo video slot: e.g. '/assets/videos/project-4-demo.mp4' or an external video URL
    videoUrl: '/assets/images/my projects/Gymstato.mp4',
    // Dedicated APK download slot: e.g. '/assets/downloads/inventory-pos.apk' or Google Drive/GitHub Release APK link
    apkUrl: '/assets/images/my projects/GYMSTATO.apk',
  },
];

export const CERTIFICATE_CATEGORIES = [
  'All',
  'academic',
  'seminars',
];

const ACADEMIC_FILES = ['26.png', '42.png', '55.png', '58.png', '69.png'];
const ACADEMIC_FILENAMES = ['NOMINEE FOR BEST IN PROJECT DOCUMENTATION', 'NOMINEE FOR BEST IN BEST IN DATA MANAGEMENT', 'NOMINEE FOR BEST PRESENTER', 'BEST PRESENTER', 'NOMINEE FOR BEST COLLABORATIVE OUTPUT'];

const SEMINAR_FILES = [
  '6152171241842872682.jpg',
  'certifika_no_1227_download.png',
  'certifika_no_305_download.png',
  'Screenshot 2026-11-28 225027.png',
  'Screenshot 2026-11-28 225408.png',
  'Screenshot 2026-11-28 225507.png',
  'Screenshot 2026-11-28 225529.png',
  'Screenshot 2026-11-28 225648.png',
  'Screenshot 2026-11-28 225916.png',
  'Screenshot 2026-11-28 225956.png',
  'Screenshot 2026-11-28 230040.png',
  'Screenshot 2026-11-28 230110.png',
  'Screenshot 2026-11-28 230139.png',
  'Screenshot 2026-11-28 230211.png',
  'Screenshot 2026-11-28 230237.png',
  'Screenshot 2026-11-28 230354.png',
  'Screenshot 2026-11-28 230418.png',
];

const SEMINAR_FILENAMES = [
  'Labor Education Project T.U.K.L.A.S 2026',
  'Participant Base Build MiMaRoPa - MARSU',
  'Teami Avalanche University Connect @ Marinduque State University',
  'AI & CYBERSECURITY: How Artificial Intelligence Is Changing Cyber Threats',
  'BASIC ANDROID MOBILE DEVELOPMENT',
  'Al-Powered IT: Using Generative Al for Coding,Debugging, and Software Development.',
  'Al-Powered IT: Using Generative Al for Coding, Debugging, and Software Development,',
  'Cybersecurity Awareness Month 2026 - HABI: Salig Gawa, Tibay sa Banta.',
  'Networking Basics',
  'Introduction to Cybersecurity',
  'Networking Devices and Initial Configuration',
  'Endpoint Security',
  'Network Defense',
  'Cyber Threat Management',
  'Junior Cybersecurity Analyst Career Path Exam',
  'Introduction to Java',
  'Java Intermediate',
];

export const CERTIFICATES = [
  ...ACADEMIC_FILES.map((file, index) => ({
    id: `academic-${index + 1}`,
    number: String(index + 1).padStart(2, '0'),
    category: 'academic',
    title: `Academic Certificate — ${ACADEMIC_FILENAMES[index]}`,
    issuer: 'academic certificate',
    year: '2026',
    description: `Saved in /assets/images/academic certificate/${file}`,
    image: `/assets/images/academic certificate/${file}`,
  })),
  ...SEMINAR_FILES.map((file, index) => ({
    id: `seminar-${index + 1}`,
    number: String(ACADEMIC_FILES.length + index + 1).padStart(2, '0'),
    category: 'seminars',
    title: `Seminar Certificate — ${SEMINAR_FILENAMES[index]}`,
    issuer: 'seminar certificate',
    year: '2026',
    description: `Saved in /assets/images/seminar certificate/${file}`,
    image: `/assets/images/seminar certificate/${file}`,
  })),
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'Bea is dependable under pressure. As our capstone programmer, she translates our group ideas into working features quickly and keeps our codebase clean and organized.',
    author: 'Capstone Groupmate',
    role: 'BSIT 4th Year • Marinduque State University',
    // Avatar slot: replace frontend/public/assets/images/avatar-1.svg
  
  },
  {
    id: 'test-2',
    quote:
      'She balances both technical implementation and user interface polish—always eager to learn new tools and refine every detail before presentation.',
    author: 'Project Collaborator',
    role: 'Software Development Track • MarSU',
    
  },
];
