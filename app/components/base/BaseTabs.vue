<script setup lang="ts">
import type { ITab } from '~/types/tabs';

// Data
// -- props
defineProps<{ tabs: ITab[]; activeTab: string }>();

// -- emits
defineEmits<{ (e: 'on-change', tab: ITab): void }>();
</script>

<template>
  <div class="tabs" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="tabs__item"
      role="tab"
      :class="{ 'tabs__item--active': tab.id === activeTab }"
      @click="$emit('on-change', tab)"
    >
      {{ tab.title }}
    </button>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/base/tabs';
</style>
