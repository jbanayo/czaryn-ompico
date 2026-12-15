export const site = {
  name: 'Czaryn Ompico',
  fullName: 'Czaryn Diane Salazar Ompico',
  nameJa: 'オンピコ ザリン ダヤン サラザー',
  role: 'Robotics & System Integration Engineer',
  tagline: 'Bridging Real-World Robotics, Multimodal Sensing & Production CAD/DELMIA Automation',
  description:
    'Robotics and Mechatronics Engineer with an MSc in Systems Life Engineering (Maebashi Institute of Technology). Experienced in humanoid & rehabilitation robot integration (ROS, C++, Python), 3D vision & textile sensing, safety validation, and CATIA/DELMIA engineering automation.',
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
    { label: 'Projects', href: '/projects' },
    { label: 'Research', href: '/research' },
  ],
};

export const highlights = [
  { metric: '1 wk → 5 min', label: 'DELMIA 600-point spot-welding & interference check automation' },
  { metric: '6 Tools', label: 'Production CATIA / DELMIA Excel VBA Design DX suite' },
  { metric: '9 Papers', label: 'International robotics conferences & peer-reviewed journals (incl. Sensors 2026)' },
  { metric: '4 IP Filings', label: 'Intellectual property disclosures for rehabilitation robotics' },
];

export const pillars = [
  {
    kicker: '01 / ROBOTICS & SYSTEM INTEGRATION',
    title: 'Real-Robot Control & Multi-Module Integration',
    detail:
      'Hands-on integration of sensors, actuators, microcontrollers, and software stacks across physical platforms—including NAO humanoid movement imitation (ROS, C++, Python) and the TAYÔ lower-limb rehabilitation robot.',
  },
  {
    kicker: '02 / DESIGN DX & AUTOMATION TOOLING',
    title: 'CATIA & DELMIA Engineering Automation',
    detail:
      'Built 6 production Excel VBA tools for automotive production engineering—automating 3D configurators, assembly tree restructuring, 600-tag DELMIA spot-welding setup, and automated gun/jig interference checking.',
  },
  {
    kicker: '03 / MULTIMODAL SENSING',
    title: '3D Vision & Tactile / Textile Sensing',
    detail:
      'MSc research combining 3D depth cameras and textile sensors for robotic-assisted TMS localization, plus multi-camera benchmarking (RealSense, Kinect, ASUS Xtion, DepthSense) and skeletal tracking.',
  },
  {
    kicker: '04 / VALIDATION & SAFETY',
    title: 'Prototype-to-Real-World Reliability',
    detail:
      'Led safety trial guideline design, clinical evaluation documentation, hardware/wiring debugging, and cross-functional demonstrations bridging R&D prototypes and operational systems.',
  },
];

export const skillGroups = [
  {
    category: 'Robotics & Programming',
    items: ['C++', 'Python', 'ROS', 'NAOqi / Choregraphe', 'Arduino', 'C#', 'I2C / Embedded Controls', 'Excel VBA'],
  },
  {
    category: '3D Vision & Sensing',
    items: ['Intel RealSense', 'Kinect', 'ASUS Xtion PRO LIVE', 'DepthSense', 'OpenNI', 'NUITRACK', 'Textile / Tactile Sensors'],
  },
  {
    category: 'CAD / Simulation & Mechanical',
    items: ['CATIA V5', 'DELMIA', 'Fusion 360', 'SolidWorks', 'AutoCAD', 'IJCAD', '3D Jig & Fixture Design', 'GibbsCAM'],
  },
  {
    category: 'Systems & Languages',
    items: ['Linux', 'Windows', 'macOS', 'English (TOEFL iBT 109)', 'Japanese (JLPT N2 Candidate)', 'Tagalog (Native)', 'French (A1.1)'],
  },
];

export const experience = [
  {
    period: 'Apr 2026 – Present',
    role: 'Production & CAD Automation Engineer (Design DX)',
    org: 'Nihon Highcomm Co., Ltd. (日本ハイコム株式会社)',
    location: 'Gunma, Japan',
    summary:
      'Automotive production engineering, 3D equipment/jig design, and Design DX automation for major OEM production lines.',
    bullets: [
      'Engineered 6 Excel VBA automation tools for CATIA V5 and DELMIA, reducing recurring 3D modeling, assembly tree management, and simulation prep from days/weeks to minutes or a single click.',
      'Built the DELMIA SPW Generator to batch-create 300–600 spot-welding robot tags and automate WORK/JIG/GUN interference checking—compressing ~1 week of manual effort into ~5 minutes.',
      'Developed the Sphere-Weight Creator to compute radius, volume, and density for center-of-gravity spheres in CATIA/DELMIA, supporting robot path planning and payload programming.',
      'Executed 3D mechanical, bracket, and jig design, 2D fabrication drawings (CATIA, IJCAD), and post-procurement assembly verification.',
    ],
  },
  {
    period: 'Mar 2022 – Mar 2024',
    role: 'Research Associate — Electronics & Controls',
    org: 'Institute of Biomedical Engineering and Health Technologies (IBEHT), DLSU',
    location: 'Manila, Philippines',
    summary:
      'Core robotics engineer on the TAYÔ Project, a robotic assistive device for early trunk and lower-limb rehabilitation.',
    bullets: [
      'Designed, programmed (C++/Arduino), wired (I2C), and debugged the embedded electronics and control system on the physical rehabilitation robot.',
      'Authored and implemented hardware safety trial protocols; co-authored 4 IP disclosures and supported 5 clinical/technical stakeholder demonstrations.',
      'Trained and mentored junior research assistants in electronics, wiring, and control system troubleshooting.',
    ],
  },
  {
    period: 'Oct 2020 – Sep 2021',
    role: 'Research Assistant',
    org: 'Institute of Biomedical Engineering and Health Technologies (IBEHT), DLSU',
    location: 'Manila, Philippines',
    summary:
      'Supported device programming, UI/application design, clinical trial protocol documentation, and conference dissemination for the TAYÔ Project.',
    bullets: [
      'Contributed to embedded device programming, operator UI design for companion application/web interfaces, and device evaluation reports.',
      'Earned Good Clinical Practice (GCP) certification and presented findings at HNICEM 2020/2021 and ICOBE 2021.',
    ],
  },
  {
    period: 'Jul 2018 – May 2019',
    role: 'Robotics Research Intern',
    org: 'Mizuuchi Laboratory of Robotics, Tokyo University of Agriculture and Technology (TUAT)',
    location: 'Tokyo, Japan',
    summary:
      'Developed real-time human movement imitation pipelines on the NAO humanoid robot using 3D depth sensors and ROS.',
    bullets: [
      'Benchmarked multiple 3D depth cameras (Kinect, ASUS Xtion PRO LIVE, DepthSense, Intel RealSense) with OpenNI and NUITRACK skeletal tracking.',
      'Implemented human-to-humanoid motion imitation in C++ and Python using ROS, NAOqi, and Choregraphe.',
    ],
  },
];

export const education = [
  {
    period: 'Apr 2024 – Mar 2026',
    degree: 'MSc in Systems Life Engineering',
    institution: 'Maebashi Institute of Technology',
    location: 'Gunma, Japan',
    detail:
      'Thesis: Development of a Robotic-Assisted Localization System for Transcranial Magnetic Stimulation (TMS) using 3D Camera and Textile Sensors.',
  },
  {
    period: 'Apr 2014 – Sep 2021',
    degree: 'BS in Manufacturing Engineering and Management (Mechatronics & Robotics)',
    institution: 'De La Salle University',
    location: 'Manila, Philippines',
    detail:
      'Focus: Control Engineering, Machine Learning, Robotics, CATIA V5, AutoCAD, GibbsCAM, C/Arduino, CNC & Manufacturing Systems.',
  },
  {
    period: 'Sep 2016 – Dec 2016',
    degree: 'Exchange Student — Mechanical Systems Engineering (AIMS Program)',
    institution: 'Tokyo University of Agriculture and Technology (TUAT)',
    location: 'Tokyo, Japan',
    detail: 'Research internship in Mizuuchi Laboratory specializing in robotics.',
  },
];

export const publications = [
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
    year: '2024',
    title: 'Towards the Development of a Composed Set of Safety Trial Guidelines for Assistive Robotics in the Philippines',
    venue: 'ISPRM 2024',
    doi: '',
  },
  {
    year: '2023',
    title: 'Review of Methods of Finding Muscle Torque in Lower Limb Rehabilitation',
    venue: 'IEEE HNICEM 2023',
    doi: '10.1109/HNICEM60674.2023.10589263',
  },
  {
    year: '2023',
    title: 'Safety Evaluation of Lower Limb Rehabilitation Robots',
    venue: 'ISBE 2023',
    doi: '',
  },
  {
    year: '2023',
    title: 'Benefits or Importance of Sit-to-Stand Training for Post-Stroke Patients',
    venue: 'ISBE 2023',
    doi: '',
  },
  {
    year: '2021',
    title: 'Recent Developments on Social Robots and Imitation Learning for Robotic Therapy',
    venue: 'Journal of Physics: Conference Series (ICOBE 2021)',
    doi: '10.1088/1742-6596/2071/1/012021',
  },
  {
    year: '2020',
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

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
