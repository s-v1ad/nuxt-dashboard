<script setup lang="ts"></script>

<template>
  <div class="default-layout">
    <TheNavigation class="default-layout__navigation" />

    <TheHeader class="default-layout__header" />

    <main class="default-layout__content">
      <BaseScroll :key="$route.name">
        <slot />
      </BaseScroll>
    </main>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/layouts/default-layout';
</style>
