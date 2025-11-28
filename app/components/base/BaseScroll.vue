<script setup lang="ts">
import Simplebar from 'simplebar-vue';

import 'simplebar-vue/dist/simplebar.min.css';
</script>

<template>
  <Simplebar :auto-hide="false" class="scroll">
    <slot />
  </Simplebar>
</template>

<style scoped lang="scss">
.scroll {
  height: 100%;

  &.simplebar-scrollable-y {
    padding-right: function.rem(24);
  }

  :deep(.simplebar-track) {
    background-color: var(--color-blue-300);
    width: function.rem(3);
    overflow: visible;

    .simplebar-scrollbar {
      cursor: pointer;

      &::before {
        left: 50%;
        top: 0;
        bottom: 0;
        width: 10px;
        background-color: var(--color-white);
        opacity: 1;
        transform: translateX(-50%);
      }
    }
  }
}
</style>
