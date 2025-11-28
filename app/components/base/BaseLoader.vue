<script setup lang="ts">
type TLoaderSize = 'small' | 'medium' | 'large';
// Data
// -- props
withDefaults(defineProps<{ size?: TLoaderSize }>(), {
  size: 'medium'
});
</script>

<template>
  <div class="loader">
    <div class="loader__block" :class="`loader--${size}`" />
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/base/loader';
</style>
