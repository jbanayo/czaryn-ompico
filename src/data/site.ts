export const site = {
  name: 'Czaryn Diane S. Ompico',
  fullName: 'Czaryn Diane Salazar Ompico',
  nameJa: 'オンピコ ザリン ダヤン サラザー',
  role: 'Robotics & System Integration Engineer',
  subtitle: 'Robotics & System Integration Engineer · Mechatronics & CAD/DELMIA Automation',
  description:
    'Robotics and Mechatronics Engineer (MSc Systems Life Engineering, 2026) with 7+ years of hands-on research and engineering experience across humanoid robotics, lower-limb rehabilitation robots, robotic TMS localization, and industrial robotic-arm automation.',
  location: 'Gunma / Tokyo, Japan',
  stagingNoIndex: true,
  links: {
    email: 'czarynompico@gmail.com',
    linkedin: 'https://www.linkedin.com/in/czaryn-ompico/',
    orcid: 'https://orcid.org/0009-0008-4263-477X',
    phone: '+81 80-8091-1066',
  },
  nav: [
    { label: 'Overview', href: '/' },
    { label: 'Research', href: '/research' },
  ],
};

export const highlights = [
  { metric: '7+ Years', label: 'Hands-on robotics research, integration & engineering' },
  { metric: '1 wk → 5 min', label: 'DELMIA robotic-arm spot-welding & collision check tool' },
  { metric: '6 Papers · 3 Talks', label: 'Peer-reviewed publications & oral presentations' },
  { metric: '4 IP Filings', label: 'Intellectual property disclosures in assistive robotics' },
];

export const vbaTools = [
  {
    name: 'SPW Generator',
    software: 'DELMIA + Excel',
    detail: 'Batch-creates 300–600 spot-welding targets for industrial robotic arms, prepares isolated WORK/JIG/GUN data, and automates collision/interference checking.',
    impact: '~1 week → ~5 min',
  },
  {
    name: 'Sphere-Weight Creator',
    software: 'CATIA / DELMIA',
    detail: 'Computes radius, volume, and density for center-of-gravity spheres to guide industrial robotic-arm gripping, transfer, and payload programming.',
    impact: '1 hour → Instant',
  },
  {
    name: 'Auto-Tree',
    software: 'CATIA V5 + Excel',
    detail: 'Bulk-edits properties, positions, and tree ordering across massive CATIAProducts (thousands to 100k+ occurrences) and exports into standard folders.',
    impact: '~1 week → 10–60 min',
  },
  {
    name: 'Light Curtain Configurator',
    software: 'CATIA / DELMIA',
    detail: 'Parametric bracket & stand generator for Keyence GL-R / GL-V safety sensors with automatic sensor visibility toggling by stand height.',
    impact: '1 day → Instant',
  },
  {
    name: 'Laser Sensor Configurator',
    software: 'CATIA / DELMIA',
    detail: 'Generates ready-to-save 3D laser sensor assemblies directly from Excel inputs (height, angle, foot type, detection angle).',
    impact: '1 day → Instant',
  },
  {
    name: 'Locator-Concept Creator',
    software: 'CATIA / DELMIA',
    detail: 'Generates and batch-edits jig workpiece support concepts (clamp, no-clamp, pin, guide) from coordinates, angles, and offsets.',
    impact: '1 day → Instant',
  },
];

export const experience = [
  {
    period: 'Apr 2026 – Present',
    role: 'Production & Robotics CAD Automation Engineer (Design DX)',
    org: 'Nihon Highcomm Co., Ltd. (日本ハイコム株式会社)',
    location: 'Gunma, Japan',
    summary:
      'Automotive OEM robotic-arm production engineering, 3D mechanical/jig design, and CATIA/DELMIA Excel VBA automation.',
    bullets: [
      'Engineered 6 production Excel VBA automation tools driving CATIA V5 and DELMIA for automotive OEM robotic-arm welding lines, compressing 1-day to 1-week manual workflows into one-click or 5-minute automated runs.',
      'Built the DELMIA SPW Generator to batch-create 300–600 spot-welding targets for industrial robotic arms, prepare non-destructive WORK/JIG/GUN datasets, mount welding guns at robot-arm poses, and run automated interference checks (~1 week to ~5 minutes).',
      'Developed the Sphere-Weight Creator to compute radius, volume, and density for center-of-gravity spheres in CATIA/DELMIA, supporting industrial robotic-arm gripping, transfer, and payload programming (1 hour to instant).',
      'Delivered 3D mechanical, bracket, and jig assemblies for robotic-arm production cells, 2D fabrication drawings (CATIA, IJCAD), and assembly evaluation.',
    ],
    showVbaTable: true,
  },
  {
    period: 'Mar 2022 – Mar 2024',
    role: 'Research Associate — Electronics & Controls',
    org: 'Institute of Biomedical Engineering and Health Technologies (IBEHT), De La Salle University',
    location: 'Manila, Philippines',
    summary:
      'Core system integration engineer on the TAYÔ Project, a robotic device for early trunk and lower-limb rehabilitation.',
    bullets: [
      'Programmed control firmware (C++ / Arduino), wired I2C sensor/actuator buses, and diagnosed electronics, wiring, and control issues on the physical robot.',
      'Authored and executed hardware safety trial protocols, co-authored 4 IP disclosures, and supported 5 live demonstrations with clinical and technical consultants.',
      'Trained and supervised junior research assistants in controls and hardware troubleshooting.',
    ],
    showVbaTable: false,
  },
  {
    period: 'Oct 2020 – Sep 2021',
    role: 'Research Assistant',
    org: 'Institute of Biomedical Engineering and Health Technologies (IBEHT), De La Salle University',
    location: 'Manila, Philippines',
    summary:
      'Supported device programming, operator UI design, clinical trial documentation, and conference dissemination for the TAYÔ Project.',
    bullets: [
      'Contributed to device programming, companion app/web UI design, device evaluation reports, and Clinical Trial Protocol documentation.',
      'Completed Good Clinical Practice (GCP) certification and presented research at IEEE HNICEM 2020/2021 and ICOBE 2021.',
    ],
    showVbaTable: false,
  },
  {
    period: 'Jul 2018 – May 2019',
    role: 'Robotics Research Intern',
    org: 'Mizuuchi Laboratory of Robotics, Tokyo University of Agriculture and Technology (TUAT)',
    location: 'Tokyo, Japan',
    summary:
      'Built a real-time human movement imitation pipeline on the NAO humanoid robot using 3D depth sensors and ROS.',
    bullets: [
      'Developed a real-time human movement imitation pipeline on the NAO humanoid robot in C++ and Python using ROS and NAOqi.',
      'Integrated and benchmarked 3D depth cameras (Intel RealSense, Kinect, ASUS Xtion PRO LIVE, DepthSense) with OpenNI and NUITRACK skeletal tracking, validating motion execution on physical humanoid hardware.',
    ],
    showVbaTable: false,
  },
];

export const education = [
  {
    period: 'Apr 2024 – Mar 2026',
    degree: 'MSc in Systems Life Engineering',
    institution: 'Maebashi Institute of Technology',
    location: 'Gunma, Japan',
    details: [
      'Thesis: Development of a Robotic-Assisted Localization System for Transcranial Magnetic Stimulation (TMS) using 3D Camera and Textile Sensors.',
    ],
  },
  {
    period: 'Apr 2014 – Sep 2021',
    degree: 'BS in Manufacturing Engineering & Management (Mechatronics & Robotics)',
    institution: 'De La Salle University',
    location: 'Manila, Philippines',
    details: [
      'Thesis: Human Movement Imitation for Robot Therapy using NAO (James Dyson Award 2020 Entry; IEEE HNICEM 2021).',
      'Exchange Program (Sep–Dec 2016): Mechanical Systems Engineering (AIMS), Tokyo University of Agriculture and Technology (TUAT), Mizuuchi Robotics Lab.',
    ],
  },
];

export const skillBars = [
  { name: 'CATIA V5 / DELMIA', level: 90 },
  { name: 'Excel VBA Automation', level: 90 },
  { name: 'C++', level: 85 },
  { name: 'Arduino / I2C', level: 85 },
  { name: 'Fusion 360', level: 85 },
  { name: 'Python', level: 75 },
  { name: '3D Depth Cameras', level: 75 },
  { name: 'Capacitive / Textile Sensors', level: 75 },
  { name: 'ROS / NAOqi', level: 70 },
];

export const additionalTools = [
  'Intel RealSense',
  'Kinect',
  'ASUS Xtion PRO LIVE',
  'DepthSense',
  'OpenNI',
  'NUITRACK',
  'AutoCAD',
  'IJCAD',
  'SolidWorks',
  'C#',
  'GibbsCAM',
];

export const languages = [
  { name: 'English', note: 'TOEFL iBT 109', level: 100 },
  { name: 'Tagalog', note: 'Native', level: 100 },
  { name: 'Japanese', note: 'JLPT N2 Candidate', level: 75 },
  { name: 'French', note: 'Basic (A1.1)', level: 30 },
];

export const peerReviewedPublications = [
  {
    year: '2026',
    title: 'Development of a Robot-Assisted TMS Localization System Using Dual Capacitive Sensors for Coil Tilt Detection',
    venue: 'Sensors (MDPI) · First Author (C. D. S. Ompico, J. N. Banayo, Y. Mashio, M. Odagaki, Y. Kikuchi, A. C. Sy, H. Kurosaki)',
    doi: '10.3390/s26020693',
  },
  {
    year: '2025',
    title: 'Robotic Rehabilitation Devices in the Philippines: A Review of Recent Advancements',
    venue: 'Recoletos Multidisciplinary Research Journal',
    doi: '10.32871/rmrj25si.t2406',
  },
  {
    year: '2023',
    title: 'Review of Methods of Finding Muscle Torque in Lower Limb Rehabilitation',
    venue: 'IEEE HNICEM 2023',
    doi: '10.1109/HNICEM60674.2023.10589263',
  },
  {
    year: '2021',
    title: 'Recent Developments on Social Robots and Imitation Learning for Robotic Therapy',
    venue: 'Journal of Physics: Conference Series (ICOBE 2021)',
    doi: '10.1088/1742-6596/2071/1/012021',
  },
  {
    year: '2021',
    title: 'Human Movement Imitation for Robot Therapy using NAO',
    venue: 'IEEE HNICEM 2021 / James Dyson Award 2020 Entry',
    doi: '10.1109/HNICEM54116.2021.9731985',
  },
  {
    year: '2020',
    title: 'Issues and Challenges of Rehabilitation Robots for the Lower Limb and the Importance of Trunk Control Integration',
    venue: 'IEEE HNICEM 2020',
    doi: '10.1109/HNICEM51456.2020.9400038',
  },
];

export const oralPresentations = [
  {
    year: '2024',
    title: 'Towards the Development of a Composed Set of Safety Trial Guidelines for Assistive Robotics in the Philippines',
    venue: 'ISPRM 2024 · Oral Presentation',
  },
  {
    year: '2023',
    title: 'Safety Evaluation of Lower Limb Rehabilitation Robots',
    venue: 'ISBE 2023 · Oral Presentation',
  },
  {
    year: '2023',
    title: 'Benefits or Importance of Sit-to-Stand Training for Post-Stroke Patients',
    venue: 'ISBE 2023 · Oral Presentation',
  },
];

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
