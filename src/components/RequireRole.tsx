import { useAuth } from "@/context/auth-context";

interface RequireRoleProps {
  role: string;
  children: React.ReactNode;
}

export function RequireRole({ role, children }: RequireRoleProps) {
  const { user } = useAuth();

  if (!user || user.role !== role) {
    return null;
  }

  return <>{children}</>;
}
