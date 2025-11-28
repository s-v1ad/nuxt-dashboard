<script setup lang="ts">
// Utils
const { $api } = useNuxtApp();
const route = useRoute();

// Data
const { data } = await $api.users.getOne(route.params.id as string);
</script>

<template>
  <div>
    <BaseButton @click="$router.back()">Back</BaseButton>
    <UserProfile v-if="data" :user="data" />
  </div>
</template>

<style scoped lang="scss"></style>
