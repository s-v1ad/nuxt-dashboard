<script setup lang="ts">
// Utils
const { $api } = useNuxtApp();

// Data
const { data } = await $api.products.getAll();
</script>

<template>
  <div class="products">
    <div class="products__filters">filters</div>
    <div class="products__list">
      <ProductCard v-for="product in data?.products" :key="product.id" :product />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/pages/products';
</style>
