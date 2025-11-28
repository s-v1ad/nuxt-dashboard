import type { AsyncDataOptions } from '#app';
import HttpFactory from '@/repository/factory';
import type * as AuthTypes from '~/repository/modules/auth/auth.api.types';

export const AUTH_REQUEST_KEYS = {
  root: 'auth' as const,
  byToken: (token: string) => `${AUTH_REQUEST_KEYS.root}/${token}` as const
};

class AuthModule extends HttpFactory {
  private RESOURCE = '/auth';

  async login(credentials: AuthTypes.TLoginRequest) {
    const path = `${this.RESOURCE}/login`;
    return this.call<AuthTypes.TLoginResponse>('POST', path, credentials);
  }

  async me(asyncDataOptions?: AsyncDataOptions<AuthTypes.TMeResponse>) {
    return useAsyncData<AuthTypes.TMeResponse>(
      () => AUTH_REQUEST_KEYS.root,
      () => this.call<AuthTypes.TMeResponse>('GET', `${this.RESOURCE}/me`, undefined),
      { ...asyncDataOptions }
    );
  }
}

export default AuthModule;
