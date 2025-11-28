<script setup lang="ts">
// Stores
const authStore = useAuthStore();

// Computed
// -- store state
const { user } = toRefs(authStore);
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <NuxtLink :to="{ name: 'profile' }" class="header__user">
        <BaseAvatar :name="user?.username" :src="user?.image" />
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '@styles/components/header';
</style>
