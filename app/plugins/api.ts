import { $fetch, type FetchOptions } from 'ofetch';

import AuthModule from '~/repository/modules/auth/auth.module';
import UsersModule from '~/repository/modules/users/users.module';
import ProductsModule from '~/repository/modules/products/products.module';

/** ApiInstance interface provides us with good typing */
interface IApiInstance {
  auth: AuthModule;
  users: UsersModule;
  products: ProductsModule;
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  const fetchOptions: FetchOptions = {
    baseURL: config.public.apiBase
  };

  /** create a new instance of $fetcher with custom option */
  const apiFetcher = $fetch.create(fetchOptions);

  /** an object containing all repositories we need to expose */
  const modules: IApiInstance = {
    auth: new AuthModule(apiFetcher),
    users: new UsersModule(apiFetcher),
    products: new ProductsModule(apiFetcher)
  };

  return {
    provide: {
      api: modules
    }
  };
});
