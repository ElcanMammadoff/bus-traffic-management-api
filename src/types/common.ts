export interface ApiError {
  error: string;
  details?: string[];
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
