import type { $fetch, FetchOptions } from 'ofetch';

class HttpFactory {
  private $fetch: typeof $fetch;

  constructor(fetcher: typeof $fetch) {
    this.$fetch = fetcher;
  }

  async call<T>(
    method: FetchOptions['method'],
    url: string,
    data?: object,
    fetchOptions?: FetchOptions<'json'>
  ): Promise<T> {
    const { accessToken } = useAuthStore();

    const $res: T = await this.$fetch(url, {
      method,
      body: data,
      headers: {
        Accept: 'application/json',
        ...(accessToken && { Authorization: `Bearer ${accessToken}` })
      },
      ...fetchOptions,
      onResponse: ({ response }) => {
        if (response.status === 401 && import.meta.client) {
          const { logout } = useAuthStore();
          logout();
          navigateTo({ name: 'auth' });
        }
      }
    });
    return $res;
  }
}

export default HttpFactory;
