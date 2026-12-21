import Project from '@/components/Project';
import { WORK } from '@/lib/projects';
import { SHARE_IMAGE } from '@/lib/share';

const title = 'Endemik Field School · ENDEMIK mg';
const description = WORK[0][3];
export const metadata = {
  title, description, alternates: { canonical: '/field-school/' },
  openGraph: { title, description, url: '/field-school/', images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
};

export default function Page() {
  return <Project index={0} />;
}
