import type { GlobalConfig } from 'payload'

const authed = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
const access = { read: () => true, update: authed }

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  custom: { totp: { disableAccessWrapper: { read: true } } },
  access,
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'Tasnimul Ehsan Fahad' },
    { name: 'tagline', type: 'text', defaultValue: 'AI, Technology & Digital Experiments' },
    { name: 'ownerName', type: 'text', defaultValue: 'Tasnimul Ehsan Fahad' },
    { name: 'location', type: 'text', defaultValue: 'Bangladesh' },
    { name: 'email', type: 'email', defaultValue: 'hello@tefahad.com' },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    { name: 'resume', type: 'upload', relationTo: 'media' },
    {
      name: 'socials',
      type: 'array',
      fields: [
        { name: 'platform', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  custom: { totp: { disableAccessWrapper: { read: true } } },
  access,
  fields: [
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  custom: { totp: { disableAccessWrapper: { read: true } } },
  access,
  fields: [
    { name: 'heroEyebrow', type: 'text', defaultValue: 'Tasnimul Ehsan Fahad · Bangladesh' },
    { name: 'heroHeading', type: 'text', required: true, defaultValue: 'I build things worth exploring.' },
    {
      name: 'heroSubheading',
      type: 'textarea',
      defaultValue: 'Tech, experiments, design, and the occasional rabbit hole. Curious by default.',
    },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Explore my work' },
    { name: 'ctaHref', type: 'text', defaultValue: '/work' },
    { name: 'showWork', type: 'checkbox', defaultValue: true },
    { name: 'showServices', type: 'checkbox', defaultValue: true },
    { name: 'showPosts', type: 'checkbox', defaultValue: true },
    { name: 'showTestimonials', type: 'checkbox', defaultValue: true },
  ],
}
