import HomeClient from '@/components/pages/HomeClient';
import { generateMetadata } from '@/utils/seo';

export const metadata = generateMetadata({
  title: 'Executive Portfolio Console & Dashboard',
  description: 'Explore the interactive digital profile of Montu Raja. Features creations hub, skills metrics, career logs, and direct email contact.',
  path: '/'
});

export default function HomePage() {
  return <HomeClient />;
}
