import type { AsyncDataOptions } from '#app';
import HttpFactory from '@/repository/factory';
import type * as ProductsTypes from '@/repository/modules/products/products.types.api';

export const PRODUCTS_REQUEST_KEYS = {
  root: 'products' as const,
  byId: (id: number) => `products/${id}` as const
};

class ProductsModule extends HttpFactory {
  private RESOURCE = '/products';

  async getAll(asyncDataOptions?: AsyncDataOptions<ProductsTypes.GetAllT>) {
    return useAsyncData<ProductsTypes.GetAllT>(
      PRODUCTS_REQUEST_KEYS.root,
      () => this.call<ProductsTypes.GetAllT>('GET', this.RESOURCE, undefined),
      { ...asyncDataOptions, getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] }
    );
  }

  async getById(id: number, asyncDataOptions?: AsyncDataOptions<ProductsTypes.GetByIdT>) {
    return useAsyncData<ProductsTypes.GetByIdT>(
      () => PRODUCTS_REQUEST_KEYS.byId(id),
      () => {
        const path = `${this.RESOURCE}/${id}`;
        return this.call<ProductsTypes.GetByIdT>('GET', path, undefined);
      },
      { ...asyncDataOptions, getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] }
    );
  }
}

export default ProductsModule;
