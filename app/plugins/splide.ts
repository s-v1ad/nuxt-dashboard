import { defineNuxtPlugin } from '#app';
import { Splide, SplideSlide, SplideTrack } from '@splidejs/vue-splide';
import '@splidejs/splide/dist/css/splide.min.css';

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.vueApp.component('Splide', Splide);
  nuxtApp.vueApp.component('SplideSlide', SplideSlide);
  nuxtApp.vueApp.component('SplideTrack', SplideTrack);
});
