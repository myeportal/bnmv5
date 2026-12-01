import type { ReactNode } from 'react';
import { AdminShell } from '@/components/bnm/admin-shell';

export default function SuperuserLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
