/** Links and identity. Anything still `null` renders as a visible placeholder and is listed in TODO.md. */
export const site = {
  name: 'Abhishek Sharma',
  title: 'Abhishek Sharma: Data → Decisions',
  description:
    "Category management, strategy and data. MBA at Masters' Union; ran a boutique hotel's P&L; 3 case finals in 2 months.",
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://abhishek-portfolio-v2.pages.dev',
  email: null as string | null,
  linkedin: null as string | null,
  resume: '/resume.pdf',
};

export const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'data', label: 'Data' },
  { id: 'roles', label: 'Roles' },
  { id: 'cases', label: 'Cases' },
  { id: 'projects', label: 'Projects' },
  { id: 'off-the-pitch', label: 'Off the pitch' },
  { id: 'stillness', label: 'Stillness' },
  { id: 'flight', label: 'Flight log' },
] as const;
