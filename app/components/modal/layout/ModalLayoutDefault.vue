<script setup lang="ts">
// State
defineProps<{ title?: string; description?: string; isClickOutside?: boolean }>();

const emit = defineEmits<{ (e: 'on-close'): void }>();
</script>

<template>
  <div class="default-layout">
    <div class="default-layout__content">
      <h2 v-if="title" class="default-layout__title">{{ title }}</h2>
      <p v-if="description" class="default-layout__description">{{ description }}</p>
    </div>

    <button class="default-layout__close" aria-label="Close modal" @click="emit('on-close')">
      <Icon name="IconClose" />
    </button>

    <div class="default-layout__main">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/modals/layouts/default-layout';
</style>
