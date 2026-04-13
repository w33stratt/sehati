export interface Query {
  page?: number;
  perPage?: number;
  sort?: string;
  keywords?: string;
  [x: string | number]: any;
}
