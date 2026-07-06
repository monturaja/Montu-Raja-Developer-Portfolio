import ProjectsClient from '@/components/pages/ProjectsClient';
import { generateMetadata } from '@/utils/seo';

export const metadata = generateMetadata({
  title: 'Featured Work - Projects Hub',
  description: 'Browse the full database of SaaS applications, APIs, open source packages, and tools designed and built by Montu Raja.',
  path: '/projects'
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}
