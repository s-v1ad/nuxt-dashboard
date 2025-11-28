<script setup lang="ts">
import { NAVIGATION } from '@/constants/navigation';

// Stores
const authStore = useAuthStore();

//Methods
function handleLogout() {
  authStore.logout();
  navigateTo({ name: 'auth' });
}
</script>

<template>
  <aside class="navigation">
    <div class="navigation__inner">
      <div class="navigation__header">LOGO</div>
      <nav class="navigation__list">
        <li v-for="item in NAVIGATION" :key="item.routeName" class="navigation__item">
          <NuxtLink :to="{ name: item.routeName }" class="navigation__link">
            <Icon v-if="item.icon" :name="item.icon" />
            {{ item.title }}
          </NuxtLink>
        </li>
      </nav>
      <div class="navigation__footer">
        <BaseButton as="button" class="navigation__logout" @click="handleLogout">Logout</BaseButton>
      </div>
    </div>
  </aside>
</template>

<style scoped lang="scss">
@use '@styles/components/navigation';
</style>
