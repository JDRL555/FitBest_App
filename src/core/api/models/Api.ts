export interface ApiResponse<T> {
  metadata: {
    success: boolean;
    message: string;
    status: number;
  };
  data: T | T[] | null;
}

export interface Timestamps {
  created_at: string;
  updated_at: string;
}