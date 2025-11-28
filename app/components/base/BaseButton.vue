<script setup lang="ts">
type Props = {
  as?: string;
  pending?: boolean;
  disabled?: boolean;
};

withDefaults(defineProps<Props>(), { as: 'button' });
</script>

<template>
  <component
    :is="as"
    class="button"
    :class="{ 'button--pending': pending }"
    :disabled="disabled || pending"
  >
    <Transition name="fade" mode="out-in">
      <BaseLoader v-if="pending" class="button__loader" size="small" />
    </Transition>

    <span class="button__content">
      <slot />
    </span>
  </component>
</template>

<style scoped lang="scss">
@use '@styles/components/base/button';
</style>
