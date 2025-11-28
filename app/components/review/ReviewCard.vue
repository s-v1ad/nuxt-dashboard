<script setup lang="ts">
import type { IReview } from '@/types/review';

// Data
// -- props
const props = defineProps<{ review: IReview }>();

const reviewStars = computed<boolean[]>(() => {
  return Array.from({ length: 5 }, (_, i) => i < props.review.rating);
});
</script>

<template>
  <div class="review-card">
    <div class="review-card__image"></div>

    <div class="review-card__content">
      <div class="review-card__head">
        <div class="review-card__title">{{ review.reviewerName }}</div>

        <div class="review-card__rating">
          {{ parseInt(review.rating.toFixed(1)) }}
          <Icon
            v-for="(filled, i) in reviewStars"
            :key="i"
            :name="filled ? 'IconStarSolid' : 'IconStarOutline'"
          />
        </div>
      </div>

      <div class="review-card__text">{{ review.comment }}</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/review/review-card';
</style>
