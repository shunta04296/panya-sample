import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { shop } from './src/shop.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// index.html の %PAGE_TITLE% と %PAGE_DESCRIPTION% を shop.js の文言に置き換える
const shopMeta = () => ({
  name: 'shop-meta',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html
        .replaceAll('%PAGE_TITLE%', () => escapeHtml([shop.name, shop.pageTitleNote].filter(Boolean).join('｜')))
        .replaceAll('%PAGE_DESCRIPTION%', () => escapeHtml(shop.pageDescription || '')),
  },
})

export default defineConfig({
  plugins: [shopMeta(), react(), tailwindcss()],
})
