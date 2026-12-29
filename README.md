# Wedding invitation

A phone-first invitation built with Vue 3, Vite and GSAP. It builds to a static site.

```bash
npm install
npm run dev      # local preview
npm run build    # output in dist/
npm run lint
```

## Editing the details

Everything lives in `src/config/wedding.js`: names, dates, venues, contacts, story and gallery.
The countdown, calendar links, map links and link preview follow from it.

Before sending the link to guests:

1. Replace the sample names, times, venues and phone numbers.
2. Set `isDraft` to `false`. This makes the phone numbers callable. The page itself does not warn about samples.
3. Set `siteUrl` to the hosted address, so chat apps can show the preview photo.

`public/img/link-preview.jpg` is the picture chat apps show with the link. The names and date are part of the image, so
remake it if they change.

Photos are in `public/img`. Keep the file names, or update the paths in the config, `HeroPortrait.vue`
and `assets/art/finale-palace.svg`.

## Personal links

Add the guest's name after `#for-`, with dashes for spaces: `https://example.com/#for-Sharma-family`.
Nepali names work too. A link without a name greets `defaultGuest`.
