import type { IPagination } from '~/types/pagination';
import type { IProduct } from '~/types/product';

export type GetAllT = {
  products: IProduct[];
} & IPagination;

export type GetByIdT = IProduct;
