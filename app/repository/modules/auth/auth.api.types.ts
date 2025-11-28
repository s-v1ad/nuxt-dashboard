import type { IUser } from '~/types/user';

export type TLoginRequest = {
  username: string;
  password: string;
  expiresInMins?: number;
};

export type TLoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export type TMeResponse = IUser;
