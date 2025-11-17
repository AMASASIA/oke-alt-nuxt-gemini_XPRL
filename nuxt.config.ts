import { defineNuxtConfig } from 'nuxt'

export default defineNuxtConfig({
  ssr: false,
  app: {
    head: {
      title: 'XRP NFT Minter',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' }
      ]
    }
  },
  css: ['~/assets/main.css'],
  modules: []
})
