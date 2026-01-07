import { useQuery } from '@tanstack/react-query';
import type { Role, PagedData } from '../types';

const API_BASE = 'http://localhost:3002';

export const rolesQueryKey = 'roles';

export function useRoles() {
  return useQuery({
    queryKey: [rolesQueryKey],
    queryFn: async (): Promise<Role[]> => {
      const map: Record<string, Role> = {};
      let page = 1;
      let hasMore = true;
      const allRoles: Role[] = [];

      while (hasMore) {
        const res = await fetch(`${API_BASE}/roles?page=${page}`);
        if (!res.ok) {
          throw new Error('Failed to fetch roles');
        }
        const data: PagedData<Role> = await res.json();
        data.data.forEach((role) => {
          map[role.id] = role;
          allRoles.push(role);
        });
        hasMore = data.next !== null;
        page++;
      }

      return allRoles;
    },
  });
}

export function useRolesMap() {
  const { data: roles, isLoading, isError } = useRoles();

  const rolesMap =
    roles?.reduce((acc, role) => {
      acc[role.id] = role;
      return acc;
    }, {} as Record<string, Role>) ?? {};

  return { rolesMap, isLoading, isError };
}
