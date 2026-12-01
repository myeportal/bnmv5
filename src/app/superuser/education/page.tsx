import { AdminPage } from '@/components/bnm/admin-page';
import { bnmRepository } from '@/lib/bnm/repository';

export default function EducationPage() {
  const courses = bnmRepository.getCourses();

  return (
    <AdminPage
      eyebrow="Education"
      title="Turn BNM knowledge into structured learning products"
      intro="Education should convert BNM media and research into courses, credentials, memberships, and later educational game experiences."
      cards={[
        { title: 'Courses', body: 'Build course shells from existing BNM content around blockchain, AI, business, and technology.', meta: 'Core' },
        { title: 'Credentials', body: 'Track certifications, digital credentials, and completion paths tied to learning progress.', meta: 'Trust' },
        { title: 'Membership library', body: 'Organize paid or member-only learning resources and archives.', meta: 'Access' },
        { title: 'Learning paths', body: 'Connect articles, videos, webinars, and modules into structured progression tracks.', meta: 'Journey' },
        { title: 'Educational games', body: 'Reserve structure for quizzes, simulations, and interactive learning products.', meta: 'Future' },
        { title: 'Institutional offerings', body: 'Keep room for schools, workforce programs, companies, and public-sector training offers.', meta: 'B2B/B2G' },
      ]}
      table={{
        columns: ['Title', 'Format', 'Status', 'Source'],
        rows: courses.map((course) => [course.title, course.format, course.status, course.source]),
      }}
    />
  );
}
