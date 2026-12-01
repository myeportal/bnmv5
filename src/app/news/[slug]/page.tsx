import { PublicStoryPage } from '@/features/public/public-story';
import { bnmRepository } from '@/lib/bnm/repository';

export function generateStaticParams() {
  return bnmRepository.getContentItems().map((item) => ({ slug: item.slug }));
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  return <PublicStoryPage slug={params.slug} />;
}
