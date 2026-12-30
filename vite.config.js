import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { wedding } from './src/config/wedding.js'
import { fullDate, weekday } from './src/utils/dates.js'

// Chat apps read link previews from the raw HTML, so these tags have to exist at build time.
function linkPreview() {
  const title = `${wedding.bride.firstName} & ${wedding.groom.firstName} · Wedding invitation`
  const { ceremonyAt, ceremonyDate, city } = wedding
  const description = `You are invited. ${weekday(ceremonyAt)}, ${fullDate(ceremonyDate)}, ${city}.`
  const meta = (attribute, name, content) => ({ tag: 'meta', attrs: { [attribute]: name, content }, injectTo: 'head' })
  const previewImage = wedding.siteUrl && new URL('img/link-preview.jpg', `${wedding.siteUrl}/`).href

  return {
    name: 'link-preview',
    transformIndexHtml: (html) => ({
      html: html.replace(/<title>.*<\/title>/, () => `<title>${title.replace('&', '&amp;')}</title>`),
      tags: [
        meta('name', 'description', description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:title', title),
        meta('property', 'og:description', description),
        ...(previewImage
          ? [
              meta('property', 'og:url', `${wedding.siteUrl}/`),
              meta('property', 'og:image', previewImage),
              // With the size given, chat apps show the picture on the very first share.
              meta('property', 'og:image:width', '1200'),
              meta('property', 'og:image:height', '630'),
              meta('property', 'og:image:alt', title),
              meta('name', 'twitter:card', 'summary_large_image'),
            ]
          : []),
      ],
    }),
  }
}

export default defineConfig({
  // Relative paths let the build run from any folder or host.
  base: './',
  plugins: [vue(), linkPreview()],
})
