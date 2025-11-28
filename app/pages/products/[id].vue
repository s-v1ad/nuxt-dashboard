<script setup lang="ts">
import type { ITab } from '~/types/tabs';

// Utils
const { $api } = useNuxtApp();
const route = useRoute();

const { data } = await $api.products.getById(parseInt(route.params.id as string));

// Data
// -- local state
const tabsList: ITab[] = [
  { id: 'details', title: 'Details' },
  { id: 'reviews', title: 'Reviews' }
];

// Composables
const { activeTab, onChangeTab } = useTabs(tabsList, { updateRoute: true });
</script>

<template>
  <div class="product">
    <div class="product__image">
      <Splide class="product__slider">
        <SplideSlide v-for="image in data?.images" :key="image">
          <NuxtImg :src="image" :alt="data?.title" />
        </SplideSlide>
      </Splide>
    </div>

    <div class="product__block">
      <h1 class="product__title">{{ data?.title }}</h1>

      <div class="product__price">Price: {{ data?.price }}$</div>

      <BaseButton class="product__button">Add to cart</BaseButton>
    </div>

    <div class="product__details">
      <BaseTabs :tabs="tabsList" :active-tab @on-change="onChangeTab" />

      <div class="product__content">
        <div class="product__reviews">
          <template v-if="activeTab === 'reviews'">
            <ReviewCard v-for="review in data?.reviews" :key="review.date" :review />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/pages/product';
</style>
