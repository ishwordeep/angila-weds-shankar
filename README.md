# Wedding invitation

A phone-first invitation built with Vue 3, Vite and GSAP. It builds to a static site.

```bash
npm install
npm run dev      # local preview
npm run build    # output in dist/
npm run lint
```

## Editing the details

Each event has a Nepali date, which guests see, and a clock time, which the countdown uses. Change both together.

Everything lives in `src/config/wedding.js`: names, dates, venues, contacts and story.
The countdown, map links and link preview follow from it.

Before sending the link to guests:

1. Check the names, times, venues and phone numbers.
2. Set `siteUrl` to the hosted address, so chat apps can show the preview photo.

`public/img/link-preview.jpg` is the picture chat apps show with the link. The names and date are part of the image, so
remake it if they change.

The music is `public/audio/music.mp3`. To use another track, replace the file and the credit in `MusicButton.vue` and `public/credits.txt`. Make the
file itself quiet (about -32 LUFS), because iPhones ignore the volume a page asks for.

Photos are in `public/img`. Keep the file names, or update the paths in the config, `HeroPortrait.vue`
and `assets/art/finale-palace.svg`.

## Personal links

Add the guest's name after `#for-`, with dashes for spaces: `https://example.com/#for-Sharma-family`.
Nepali names work too. A link without a name greets `defaultGuest`.
