import Project from '@/components/Project';
import { WORK } from '@/lib/projects';
import { SHARE_IMAGE } from '@/lib/share';

const title = 'Nosy Ala · ENDEMIK mg';
const description = WORK[1][3];
export const metadata = {
  title, description, alternates: { canonical: '/nosy-ala/' },
  openGraph: { title, description, url: '/nosy-ala/', images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
};

export default function Page() {
  return <Project index={1} />;
}
