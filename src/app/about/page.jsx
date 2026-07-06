import AboutClient from '@/components/pages/AboutClient';
import { generateMetadata } from '@/utils/seo';

export const metadata = generateMetadata({
  title: 'Professional Journey & Credentials',
  description: 'Review the technical skills toolkit, education milestones, certified qualifications, and work timeline logs of Montu Raja.',
  path: '/about'
});

export default function AboutPage() {
  return <AboutClient />;
}
