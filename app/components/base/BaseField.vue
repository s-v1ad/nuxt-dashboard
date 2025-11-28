<script setup lang="ts">
// Props
defineProps<{ label?: string; tip?: string; error?: string }>();

//
const id = useId();
</script>

<template>
  <div class="field">
    <label v-if="label" :for="id" class="field__label">{{ label }}</label>

    <div v-if="$slots.default" class="field__content">
      <slot :id />
    </div>

    <div v-if="tip" class="field__text field__text--tip">{{ tip }}</div>
    <div v-if="error" class="field__text field__text--error">{{ error }}</div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/base/field';
</style>
