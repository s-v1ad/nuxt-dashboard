<script setup lang="ts">
import { AUTH_REQUEST_KEYS } from '~/repository/modules/auth/auth.module';
import type { TLoginRequest } from '~/repository/modules/auth/auth.api.types';

// Utils
const { $api } = useNuxtApp();
const route = useRoute();

// Stores
const authStore = useAuthStore();

// Data
// -- props
definePageMeta({ layout: 'empty' });

// -- local state
const pending = ref<boolean>(false);
const formData = reactive<TLoginRequest>({
  username: 'emilys',
  password: 'emilyspass'
});

// Methods
// -- store methods
const { setTokens, setUser } = authStore;

// -- local methods
async function onSubmit() {
  try {
    pending.value = true;
    const response = await $api.auth.login(formData);
    // Set tokens
    setTokens({ accessToken: response.accessToken, refreshToken: response.refreshToken });

    await refreshNuxtData(AUTH_REQUEST_KEYS.root);

    // Get user
    const { data: meResponse } = await $api.auth.me();

    // Set user
    if (meResponse.value) setUser(meResponse.value);

    // Navigate to home
    navigateTo((route.query?.redirect as string) || '/');
  } catch (error: unknown) {
    console.error(error);
  } finally {
    pending.value = false;
  }
}
</script>

<template>
  <div class="auth">
    <div class="auth__inner">
      <form class="auth__form" @submit.prevent="onSubmit">
        <BaseField v-slot="{ id }" label="Username" name="username">
          <BaseInput :id="id" v-model="formData.username" placeholder="Enter your username" />
        </BaseField>

        <BaseField v-slot="{ id }" label="Password" name="password">
          <BaseInput
            :id="id"
            v-model="formData.password"
            type="password"
            placeholder="Enter your password"
          />
        </BaseField>

        <BaseButton :pending class="auth__submit">Login</BaseButton>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/pages/auth';
</style>
