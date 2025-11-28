<script setup lang="ts">
// Utils
const { $api } = useNuxtApp();

// Stores
const authStore = useAuthStore();

// This file is used to define the main layout and modal wrapper for the Nuxt application
const ModalsModalWrapper = defineAsyncComponent(
  () => import('@/components/modal/ModalWrapper.vue')
);

// Get user
// This function is used to get the user from the API
(async function () {
  if (!authStore.accessToken) return;
  const { data: meResponse } = await $api.auth.me();
  if (meResponse.value) authStore.setUser(meResponse.value);
})();
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <ClientOnly>
    <ModalsModalWrapper />
  </ClientOnly>
</template>
