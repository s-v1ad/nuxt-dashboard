<script setup lang="ts">
withDefaults(
  defineProps<{ size?: 'small' | 'medium' | 'large'; src?: string; alt?: string; name?: string }>(),
  { size: 'small' }
);
</script>

<template>
  <div class="avatar" :class="`avatar--${size}`">
    <div class="avatar__image">
      <img :src :alt />
    </div>

    <div v-if="name" class="avatar__name">{{ name }}</div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/base/avatar';
</style>
