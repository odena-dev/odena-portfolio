// V1.2 owner-confirmed content. Project stacks describe selected technical direction.
export const profile = {
  displayName: 'Odosa Enaruero',
  roles: ['Full-Stack Developer', 'Entrepreneur', 'Founder of Kentara'],
  about:
    "I'm Odosa, a Software Engineering student and full-stack developer working across frontend and backend development. I enjoy building software and exploring the business behind it. Alongside developing projects, I'm growing Kentara Technologies and starting to document my technology and everyday life through vlogs.",
  portrait: 'assets/images/portrait/odosa.webp',
  portraitAlt: 'Odosa Enaruero',
  links: [
    {
      name: 'LinkedIn',
      logo: 'assets/icons/technologies/linkedin.svg',
      url: 'https://www.linkedin.com/in/odosamamwen-enaruero-bb2606342/',
    },
    {
      name: 'GitHub',
      logo: 'assets/icons/technologies/github.svg',
      url: 'https://github.com/odena-dev',
    },
    {
      name: 'Instagram',
      logo: 'assets/icons/technologies/instagram.svg',
      url: 'https://www.instagram.com/odena.dev',
    },
    {
      name: 'Email',
      logo: 'assets/icons/email.svg',
      url: 'mailto:odosa@kentaratech.com',
    },
    {
      name: 'Kentara',
      logo: 'assets/images/organizations/kentara.webp',
      url: 'https://kentaratech.com',
    },
  ],
};

export const interests = [
  {
    title: 'Software',
    description: 'Building software and learning through projects.',
    symbol: '</>',
  },
  {
    title: 'Entrepreneurship',
    description: 'Exploring the business behind the software.',
    symbol: '↗',
  },
  {
    title: 'Tech & Life Vlogging',
    description: 'Starting to document technology and everyday life.',
    symbol: '▷',
  },
];

export const projects = [
  {
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Paystack',
      'Brevo',
      'Vercel',
    ],
    contribution: 'Full-Stack Developer',
    image: 'assets/images/projects/Sakamoto-logo-transparent.webp',
    imageAlt: 'Sakamoto brand artwork',
    id: 'sakomoto',
    name: 'Sakamoto',
    purpose: 'Restaurant food ordering platform',
    description: 'A food-ordering project for the restaurant experience.',
    status: 'in-development',
    liveUrl: 'https://sakomoto-project-niit.vercel.app/',
    repositoryUrl: 'https://github.com/odena-dev/Sakomoto-Project',
    stackLabel: 'Planned stack',
    imageKind: 'brand',
  },
  {
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Paystack',
      'Cloudinary',
    ],
    contribution: 'Full-Stack Developer',
    image: 'assets/images/projects/Darling-Nice-logo-clean.webp',
    imageAlt: 'Darling Nice brand artwork',
    id: 'darling-nice',
    name: 'Darling Nice',
    purpose: 'Natural products retail e-commerce platform',
    description: 'An e-commerce rebuild for a retail business.',
    status: 'in-development',
    liveUrl: null,
    repositoryUrl: null,
    stackLabel: 'Planned stack',
    imageKind: 'brand',
  },
  {
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase Authentication',
      'Firestore',
      'Zustand',
      'Framer Motion',
      'Paystack',
      'Vercel',
    ],
    contribution: 'Full-Stack Developer',
    image: 'assets/images/projects/Seiri-logo-light.webp',
    imageAlt: 'Seiri brand artwork',
    id: 'seiri',
    name: 'Seiri',
    purpose: 'Restaurant order management system',
    description: 'Restaurant order management, bringing orders into one workflow.',
    status: 'in-development',
    liveUrl: null,
    repositoryUrl: null,
    stackLabel: 'Planned stack',
    imageKind: 'brand',
  },
  {
    technologies: [],
    contribution: 'Full-Stack Developer',
    image: 'assets/images/projects/Lotu-logo-transparent.webp',
    imageAlt: 'Lotu brand artwork',
    id: 'lotu',
    name: 'Lotu',
    purpose: 'Artisan and service-provider booking platform',
    description: 'A Kentara product in development for booking artisan services.',
    status: 'in-development',
    liveUrl: null,
    repositoryUrl: null,
    stackLabel: 'Planned stack',
    imageKind: 'brand',
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Interfaces for the web.',
    symbol: '</>',
    technologies: [
      {
        name: 'HTML',
        logo: 'assets/icons/technologies/html.svg',
      },
      {
        name: 'CSS',
        logo: 'assets/icons/technologies/css.svg',
      },
      {
        name: 'JavaScript',
        logo: 'assets/icons/technologies/javascript.svg',
      },
      {
        name: 'React',
        logo: 'assets/icons/technologies/react.svg',
      },
      {
        name: 'Next.js',
        logo: 'assets/icons/technologies/nextjs.svg',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'The logic behind the interface.',
    symbol: '{ }',
    technologies: [
      {
        name: 'Node.js',
        logo: 'assets/icons/technologies/nodejs.svg',
      },
      {
        name: 'Express',
        logo: 'assets/icons/technologies/express.svg',
      },
      {
        name: 'REST APIs',
        logo: 'assets/icons/technologies/api.svg',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Working with structured information.',
    symbol: '≡',
    technologies: [
      {
        name: 'PostgreSQL',
        logo: 'assets/icons/technologies/postgresql.svg',
      },
      {
        name: 'MongoDB',
        logo: 'assets/icons/technologies/mongodb.svg',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    description: 'Beyond the local environment.',
    symbol: '☁',
    technologies: [
      {
        name: 'AWS',
        logo: 'assets/icons/technologies/aws.svg',
      },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Languages across the stack.',
    symbol: '( )',
    technologies: [
      {
        name: 'Python',
        logo: 'assets/icons/technologies/python.svg',
      },
      {
        name: 'JavaScript',
        logo: 'assets/icons/technologies/javascript.svg',
      },
      {
        name: 'TypeScript',
        logo: 'assets/icons/technologies/typescript.svg',
      },
      {
        name: 'C++',
        logo: 'assets/icons/technologies/cplusplus.svg',
      },
      {
        name: 'Java',
        logo: 'assets/icons/technologies/java.svg',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Workflows',
    description: 'Tools for the everyday work.',
    symbol: '⌘',
    technologies: [
      {
        name: 'Git',
        logo: 'assets/icons/technologies/git.svg',
      },
      {
        name: 'GitHub',
        logo: 'assets/icons/technologies/github.svg',
      },
      {
        name: 'Figma',
        logo: 'assets/icons/technologies/figma.svg',
      },
      {
        name: 'VS Code',
        logo: 'assets/icons/technologies/vscode.svg',
      },
    ],
  },
];

export const company = {
  name: 'Kentara Technologies',
  summary:
    'A software development company building software for growing businesses and developing its own technology products.',
  url: 'https://kentaratech.com',
  logo: 'assets/images/organizations/kentara.webp',
  products: [
    {
      name: 'Lotu',
      logo: 'assets/images/organizations/Lotu-logo-transparent.webp',
      status: 'in-development',
      url: 'https://www.kentaratech.com/products.html',
    },
  ],
};

export const experience = [
  {
    title: 'Founder & CEO',
    organization: 'Kentara Technologies',
    description: 'Building a software development company and its own technology products.',
    start: 'September 2026',
    end: 'Present',
    logo: 'assets/images/organizations/kentara.webp',
    url: 'https://kentaratech.com',
  },
  {
    title: 'AWS Student Builder Group Leader',
    organization: 'AWS Student Builder Group, Nile University of Nigeria',
    description: 'Led the AWS Student Builder Group at Nile University of Nigeria.',
    start: 'February 2025',
    end: 'June 2026',
    logo: 'assets/icons/technologies/aws.svg',
    url: 'http://linktr.ee/aws.sbg.nileuniversity',
  },
];

export const education = [
  {
    title: 'Software Engineering',
    issuer: 'Nile University of Nigeria',
    description: null,
    date: null,
    status: 'studying',
    logo: 'assets/images/credentials/nile-university.svg',
    logoLayout: 'wide',
    verificationUrl: null,
    start: 'October 2023',
    end: 'Expected graduation 2027',
  },
];

export const credentials = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    description: null,
    status: 'earned',
    date: 'September 2025',
    logo: 'assets/icons/technologies/aws.svg',
    verificationUrl:
      'https://www.credly.com/badges/9e9e4942-1663-43b0-8661-19db7bc6861c/linked_in_profile',
  },
  {
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    description: 'Working toward certification; not yet earned.',
    status: 'in-progress',
    date: null,
    logo: 'assets/icons/technologies/aws.svg',
    verificationUrl: null,
  },
  {
    title: 'NVIDIA Certified Associate — Generative AI and LLMs (NCA-GENL)',
    issuer: 'NVIDIA',
    description: 'Working toward certification; not yet earned.',
    status: 'in-progress',
    date: null,
    logo: 'assets/images/credentials/nvidia.svg',
    verificationUrl: null,
  },
];

export const achievements = [
  {
    title: 'Collective Labs Buildathon 1.0',
    issuer: 'Collective Labs',
    description:
      "Frontend & UI/UX Team Member. Contributed to the design and frontend development of a solution addressing a campus problem, including integration with the team's backend.",
    status: 'participant',
    date: 'June 2026',
    logo: 'assets/images/credentials/CLBG-logo-transparent.webp',
    logoLayout: 'wide',
    verificationUrl: null,
  },
];

export const statusLabels = {
  live: 'Live',
  'in-development': 'In development',
  planned: 'Planned',
  earned: 'Earned',
  'in-progress': 'In progress · not yet earned',
  studying: 'Currently studying',
  participant: 'Participant',
};
