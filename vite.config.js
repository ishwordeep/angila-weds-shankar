import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { wedding } from './src/config/wedding.js'
import { longDate } from './src/utils/dates.js'

// Chat apps read link previews from the raw HTML, so these tags have to exist at build time.
function linkPreview() {
  const title = `${wedding.bride.firstName} & ${wedding.groom.firstName} · Wedding invitation`
  const description = `${longDate(wedding.ceremonyAt)}, ${wedding.city}`
  const meta = (attribute, name, content) => ({ tag: 'meta', attrs: { [attribute]: name, content }, injectTo: 'head' })
  const previewImage = wedding.siteUrl && new URL('img/couple-paint.jpg', `${wedding.siteUrl}/`).href

  return {
    name: 'link-preview',
    transformIndexHtml: (html) => ({
      html: html.replace(/<title>.*<\/title>/, () => `<title>${title.replace('&', '&amp;')}</title>`),
      tags: [
        meta('name', 'description', description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:title', title),
        meta('property', 'og:description', description),
        ...(previewImage ? [meta('property', 'og:image', previewImage)] : []),
      ],
    }),
  }
}

export default defineConfig({
  // Relative paths let the build run from any folder or host.
  base: './',
  plugins: [vue(), linkPreview()],
})
