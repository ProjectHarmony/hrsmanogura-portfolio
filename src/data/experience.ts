import type { ExperienceItem } from './types'

export const experience: ExperienceItem[] = [
  {
    company: 'Department of Environment and Natural Resources',
    role: 'Software Developer',
    location: 'Quezon City, Metro Manila',
    startDate: 'Mar 2025',
    endDate: 'Present',
    bullets: [
      'Developed and maintained enterprise web applications using ASP.NET Core MVC, C#, and Entity Framework Core, implementing business workflows, data validation, and role-based access control.',
      'Integrated RESTful APIs and built backend features, optimizing database operations and ensuring secure, reliable communication with SQL Server.',
      'Deployed and maintained applications on Microsoft IIS, troubleshooting production issues, performing database migrations, and supporting stable releases.',
    ],
  },
  {
    company: 'Umpisa Inc.',
    role: 'Front-End Developer',
    location: 'Metro Manila',
    startDate: 'Jul 2023',
    endDate: 'Sep 2024',
    bullets: [
      'Collaborated closely with UI/UX designers to translate design mockups into responsive, visually appealing mobile and web interfaces.',
      'Used Git for version control, keeping development collaborative and organized across the team.',
      'Integrated the app with backend services, consuming RESTful APIs to retrieve and display dynamic content.',
    ],
  },
  {
    company: '8nergy IT Solutions',
    role: 'Junior Front-End Developer',
    location: 'Quezon City, Metro Manila',
    startDate: 'Sep 2022',
    endDate: 'Jun 2023',
    bullets: [
      'Built responsive, interactive web applications using React.js, JavaScript, HTML, and CSS.',
      'Built reusable React components and integrated REST APIs to deliver dynamic, user-friendly interfaces.',
      'Collaborated with designers and back-end developers to ship responsive, cross-browser compatible applications.',
    ],
  },
]
