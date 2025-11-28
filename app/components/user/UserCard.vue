<script setup lang="ts">
import type { IUser } from '@/types/user';

const props = defineProps<{ user: IUser }>();

const getClassByRole = computed(() => {
  return {
    'user-card--admin': props.user.role === 'admin',
    'user-card--moderator': props.user.role === 'moderator'
  };
});
</script>

<template>
  <NuxtLink
    :to="{ name: 'users-id', params: { id: user.id } }"
    class="user-card"
    :class="getClassByRole"
  >
    <div class="user-card__image">
      <BaseAvatar :src="user.image" :alt="user.firstName" class="user-card__avatar" size="large" />
    </div>

    <span class="user-card__name">{{ user.username }}</span>
  </NuxtLink>
</template>

<style scoped lang="scss">
@use '@styles/components/user/user-card';
</style>
