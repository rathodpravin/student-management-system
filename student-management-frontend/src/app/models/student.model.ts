export interface Student {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;   // yyyy-MM-dd
  course: string;
  department?: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

/** Shape of Spring Data's Page<T> JSON response */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;   // current page (0-based)
  size: number;
  first: boolean;
  last: boolean;
}
