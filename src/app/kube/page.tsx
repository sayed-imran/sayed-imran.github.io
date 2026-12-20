import type { Metadata } from 'next';
import CommunityDaysShowcase from '@/components/CommunityDaysShowcase';

export const metadata: Metadata = {
  title: 'Sayed Imran | Kubernetes Events',
  description: 'Kubernetes sessions by Sayed Imran at Kubernetes Community Days and other community events',
  robots: { index: false, follow: false },
};

export default function KubernetesEventsPage() {
  return (
    <CommunityDaysShowcase
      heading="Kubernetes Events"
      tagline="Sessions and hands-on workshops on service mesh, multi-cluster networking and platform engineering delivered at Kubernetes Community Days, cloud native meetups and other community events."
      logo="/logos/Kubernetes_logo_without_workmark.svg.png"
      topic="kubernetes"
    />
  );
}
