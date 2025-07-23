export interface PaginationLinks {
    next?: string;
    prev?: string;
}

export interface PaginationMeta {
    count: number;
    current_page: number;
    next_page: number;
    prev_page: number;
    links: PaginationLinks;
    per_page: number;
    total: number;
    total_pages: number; 
}

export interface ResponseData<T> {
    data: T[];
    meta: PaginationMeta;
}

export interface ApiResponse<T> {
    status: number;
    message: string;
    data: ResponseData<T>;
}

export interface ApiResponseNotPaginate<T> {
    status: number;
    message: string;
    data: T;
}