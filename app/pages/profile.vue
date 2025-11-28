<script setup lang="ts">
// Stores
const authStore = useAuthStore();

// Computed
// -- store state
const { user } = toRefs(authStore);
</script>

<template>
  <UserProfile v-if="user" :user />
</template>

<style scoped lang="scss"></style>
