export type APIResponse<T> = {
  data: T;
  message: string;
};

export type APIResponseWithMeta<T> = {
  data: T;
  message: string;
  meta: PaginationMeta;
};

export type PaginationMeta = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
};
