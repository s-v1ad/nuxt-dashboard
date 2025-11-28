<script setup lang="ts">
import type { IProduct } from '~/types/product';

// Data
// -- props
const props = defineProps<{ product: IProduct }>();

// Computed
const getTagByDiscount = computed(() => (props.product.discountPercentage > 0 ? 's' : 'span'));
</script>

<template>
  <article class="product-card">
    <NuxtLink
      :to="{ name: 'products-id', params: { id: product.id }, query: { tab: 'reviews' } }"
      class="product-card__image"
    >
      <NuxtImg
        :src="product.thumbnail"
        :alt="product.title"
        preload
        loading="eager"
        fetch-priority="high"
      />

      <div class="product-card__rating">
        {{ product.rating.toFixed(1) }}
        <Icon name="IconStarSolid" />
      </div>
    </NuxtLink>

    <div class="product-card__content">
      <h1 class="product-card__title">{{ product.title }}</h1>
      <div class="product-card__price">
        Price:
        <component :is="getTagByDiscount" class="product-card__old">
          {{ product.price }}
        </component>
        <span v-if="product.discountPercentage" class="">
          {{ (product.price * (1 - product.discountPercentage / 100)).toFixed(2) }}
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
@use '@styles/components/product/product-card';
</style>
