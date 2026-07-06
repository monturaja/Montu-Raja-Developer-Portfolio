import ContactClient from '@/components/pages/ContactClient';
import { generateMetadata } from '@/utils/seo';

export const metadata = generateMetadata({
  title: 'Get in Touch - Direct Inbox',
  description: 'Write directly to Montu Raja for developer employment listings, consulting services, or freelance software estimates.',
  path: '/contact'
});

export default function ContactPage() {
  return <ContactClient />;
}
