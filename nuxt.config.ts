// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath, URL } from 'node:url';

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-08-08',
  devtools: { enabled: true },
  css: ['@/assets/styles/main.scss'],
  modules: [
    '@nuxt/eslint',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxt/icon',
    '@nuxt/image'
  ],

  app: {
    head: {
      title: 'Nuxt 4 TypeScript Template',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' },
        { name: 'description', content: 'A Nuxt 4 TypeScript template with Tailwind CSS and Pinia' }
      ],

      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap'
        }
      ]
    }
  },

  vite: {
    resolve: {
      alias: {
        '@styles': fileURLToPath(new URL('./app/assets/styles', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/styles/abstracts/_functions.scss" as function; @use "@/assets/styles/abstracts/_mixins.scss" as mixin; @use "@/assets/styles/abstracts/_placeholders.scss" as *;`
        }
      }
    }
  },

  alias: {
    '@styles': fileURLToPath(new URL('./app/assets/styles', import.meta.url))
  },

  runtimeConfig: { public: { apiBase: import.meta.env.NUXT_PUBLIC_API_BASE } }
});
