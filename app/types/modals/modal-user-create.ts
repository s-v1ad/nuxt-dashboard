import type { CreateUserRequest } from '@/repository/modules/users/users.types.api';

export type IModalCreateUserProps = {
  onClose: () => void;
  onSubmit: (payload: CreateUserRequest) => void;
  pending: Ref<boolean>;
};
