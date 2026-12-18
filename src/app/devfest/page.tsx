import type { Metadata } from 'next';
import CommunityDaysShowcase from '@/components/CommunityDaysShowcase';

export const metadata: Metadata = {
  title: 'Sayed Imran | DevFest',
  description: 'Sessions by Sayed Imran at Google Developer Groups DevFest events',
  robots: { index: false, follow: false },
};

export default function DevFestPage() {
  return (
    <CommunityDaysShowcase
      heading="DevFest"
      tagline="Sessions and hands-on workshops on AI agents, on-device voice AI and Kubernetes delivered at Google Developer Groups DevFests across India."
      logo="/logos/google-developers-icon.svg"
      eventPrefix="DevFest"
    />
  );
}
