import { canAccessScope, demoSession, hasMinimumRole } from '@/lib/bnm/auth';
import type { Role } from '@/lib/bnm/types';

export function SessionBadge() {
  return (
    <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">
      {demoSession.name} · {demoSession.role}
    </div>
  );
}

export function RoleGuardNote({ requiredRole, scope }: { requiredRole: Role; scope?: string }) {
  const allowedByRole = hasMinimumRole(demoSession.role, requiredRole);
  const allowedByScope = scope ? canAccessScope(demoSession, scope) : true;
  const ok = allowedByRole && allowedByScope;

  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-sm ${
        ok
          ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100'
          : 'border-rose-400/20 bg-rose-400/10 text-rose-100'
      }`}
    >
      {ok
        ? `Access ready for ${requiredRole}${scope ? ` · ${scope}` : ''}`
        : `Blocked for current role: requires ${requiredRole}${scope ? ` · ${scope}` : ''}`}
    </div>
  );
}
