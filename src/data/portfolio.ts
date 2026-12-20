export interface Project { number: string; name: string; category: string; description: string; stack: string[]; note: string; theme: 'ark' | 'purple' | 'portfolio'; href?: string }
export const links = { github: 'https://github.com/yashwantvijay', linkedin: 'https://www.linkedin.com/in/yashwant-vijay-8ba9a61bb/' };
export const projects: Project[] = [
  { number: '01', name: 'The Ark', category: 'WEB + MOBILE PRODUCT', theme: 'ark', description: 'Contributed to product features across web and mobile, including Groups, Posts, and reusable interface flows.', stack: ['React', 'React Native', 'Node.js', 'REST APIs'], note: 'Professional work · details available on request' },
  { number: '02', name: 'PurpleMerit', category: 'BOOKING EXPERIENCE', theme: 'purple', description: 'Built a responsive booking interface with reusable React components and TypeScript.', stack: ['React', 'TypeScript', 'UI engineering'], note: 'View live project', href: 'https://purplemerit-assignment-xi.vercel.app/' },
  { number: '03', name: 'Portfolio', category: 'PERSONAL PROJECT', theme: 'portfolio', description: 'A focused home for selected work, professional experience, and the way I approach engineering.', stack: ['React', 'TypeScript', 'Vite'], note: 'View source', href: 'https://github.com/yashwantvijay/Portfolio' },
];
export const capabilities = [
  { title: 'Frontend engineering', body: 'Responsive interfaces and reusable components for web products.', skills: 'React · TypeScript · JavaScript · CSS' },
  { title: 'Mobile experiences', body: 'Cross-platform features and API-driven mobile workflows.', skills: 'React Native · Redux · REST APIs' },
  { title: 'Backend integration', body: 'Connecting interfaces with services and handling data flows.', skills: 'Node.js · Express · Axios' },
];
