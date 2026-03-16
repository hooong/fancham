export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PageResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface ApiError {
  code: string;
  message: string;
  detail?: unknown;
}
