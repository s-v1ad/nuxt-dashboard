import type { IPagination } from '~/types/pagination';
import type { IUser } from '~/types/user';

/* GET */
export type GetAllT = {
  users: IUser[];
} & IPagination;

export type GetByIdT = IUser & IPagination;

export type GetBySearchRequest = {
  q: string;
};

export type GetBySearchT = {
  users: IUser[];
} & IPagination;

/* POST */
export type CreateUserRequest = Partial<IUser>;
