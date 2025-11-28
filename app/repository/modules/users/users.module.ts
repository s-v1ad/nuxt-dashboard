import type { AsyncDataOptions } from '#app';
import HttpFactory from '@/repository/factory';
import type * as UsersTypes from '@/repository/modules/users/users.types.api';

export const USERS_REQUEST_KEYS = {
  root: 'users' as const,
  byId: (id: string) => `${USERS_REQUEST_KEYS.root}/${id}` as const,
  bySearch: (value: string) => `${USERS_REQUEST_KEYS.root}/${value || 'all'}` as const
};

class UsersModule extends HttpFactory {
  private RESOURCE = '/users';

  async getAll(asyncDataOptions?: AsyncDataOptions<UsersTypes.GetAllT>) {
    return useAsyncData<UsersTypes.GetAllT>(
      USERS_REQUEST_KEYS.root,
      (_nuxtApp, { signal }) =>
        this.call<UsersTypes.GetAllT>('GET', this.RESOURCE, undefined, { signal }),
      {
        ...asyncDataOptions,
        getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] || nuxtApp.static.data[key]
      }
    );
  }

  async getBySearch(
    query: UsersTypes.GetBySearchRequest,
    asyncDataOptions?: AsyncDataOptions<UsersTypes.GetBySearchT>
  ) {
    const path = `${this.RESOURCE}/search`;

    return useAsyncData<UsersTypes.GetBySearchT>(
      () => USERS_REQUEST_KEYS.bySearch(query.q),
      () => this.call<UsersTypes.GetBySearchT>('GET', path, undefined, { query }),
      { ...asyncDataOptions, getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] }
    );
  }

  async create(payload: UsersTypes.CreateUserRequest) {
    const path = `${this.RESOURCE}/add`;
    return this.call<UsersTypes.GetBySearchT>('POST', path, payload);
  }

  async getOne(id: string, asyncDataOptions?: AsyncDataOptions<UsersTypes.GetByIdT>) {
    return useAsyncData<UsersTypes.GetByIdT>(
      () => USERS_REQUEST_KEYS.byId(id),
      () => this.call<UsersTypes.GetByIdT>('GET', `${this.RESOURCE}/${id}`, undefined),
      { ...asyncDataOptions, getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] }
    );
  }
}

export default UsersModule;
