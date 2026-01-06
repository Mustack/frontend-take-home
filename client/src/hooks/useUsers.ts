import { useQuery } from '@tanstack/react-query';
import type { User, PagedData } from '../types';

const API_BASE = 'http://localhost:3002';

interface UseUsersParams {
  page: number;
  search?: string;
}

export function useUsers({ page, search }: UseUsersParams) {
  return useQuery({
    queryKey: ['users', page, search],
    queryFn: async (): Promise<PagedData<User>> => {
      const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
      const res = await fetch(`${API_BASE}/users?page=${page}${searchParam}`);
      if (!res.ok) {
        throw new Error('Failed to fetch users');
      }
      return res.json();
    },
  });
}

