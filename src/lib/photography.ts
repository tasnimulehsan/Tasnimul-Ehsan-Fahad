// Photography slideshow data — Tasnimul's own photos from 500px
// (https://500px.com/p/tasnimulehsan), mirrored to R2 at media.tefahad.com
// because 500px CDN URLs are signed and expire. Shutterstock previews are
// watermarked/bot-blocked, so that profile is linked instead of embedded.
// TODO: make admin-editable via a Payload "Photography" collection later.

export type Photo = {
  src: string
  title: string
  caption: string
  category: string
  width: number
  height: number
}

const CDN = 'https://media.tefahad.com/photography'

export const PHOTOGRAPHY_PROFILES = [
  { platform: '500px', url: 'https://500px.com/p/tasnimulehsan' },
  { platform: 'Shutterstock', url: 'https://www.shutterstock.com/g/tasnimulehsan' },
]

export const PHOTOS: Photo[] = [
  {
    src: `${CDN}/reflective-sunset-capturing-the-beauty-of-water-mi.jpg`,
    title: 'Reflective Sunset',
    caption: 'Water mirroring the sky — palms, a boat, and last light in Khulna.',
    category: 'Nature · 500px',
    width: 4160,
    height: 3120,
  },
  {
    src: `${CDN}/butterfly-and-mantis-on-yellow-flower-in-a-nature-.jpg`,
    title: 'Butterfly and Mantis on Yellow Flower',
    caption: 'A macro moment: butterfly and praying mantis sharing one bright blossom.',
    category: 'Nature macro · 500px',
    width: 6120,
    height: 8160,
  },
  {
    src: `${CDN}/the-mangrove-forest-sundarbans.jpg`,
    title: 'The Mangrove Forest, Sundarbans',
    caption: 'Front-angle view of nature in the largest mangrove forest on Earth.',
    category: 'Nature · 500px',
    width: 4096,
    height: 2304,
  },
  {
    src: `${CDN}/national-flag-of-bangladesh.jpg`,
    title: 'National Flag of Bangladesh',
    caption: 'Red and green, flapping in the breeze.',
    category: 'Landscapes · 500px',
    width: 4160,
    height: 3120,
  },
  {
    src: `${CDN}/rain-tree.jpg`,
    title: 'Rain Tree',
    caption: 'Green after the rain.',
    category: 'Nature · 500px',
    width: 4000,
    height: 3000,
  },
  {
    src: `${CDN}/mango-flower.jpg`,
    title: 'Mango Flower',
    caption: 'Mango blossom against deep green.',
    category: 'Nature · 500px',
    width: 4096,
    height: 2304,
  },
  {
    src: `${CDN}/beauty-of-nature.jpg`,
    title: 'Beauty of Nature',
    caption: 'A natural flower, front and centre.',
    category: 'Nature · 500px',
    width: 4096,
    height: 2304,
  },
]
