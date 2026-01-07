export interface User {
  id: string;
  first: string;
  last: string;
  roleId: string;
  photo: string;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PagedData<T> {
  data: T[];
  next: number | null;
  prev: number | null;
  pages: number;
}
