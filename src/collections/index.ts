import type { CollectionConfig, Field } from 'payload'
import { turnstileBeforeOperation } from '../security/turnstile'
import { sendContactNotification } from '../lib/email'

const authed = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
const isAdmin = ({ req }: { req: { user?: { role?: string | null } | null } }) =>
  req.user?.role === 'admin'
// Public operations must not be wrapped by payload-totp's access wrapper.
const publicReadTotp = { custom: { totp: { disableAccessWrapper: { read: true } } } }
const publicRead = { read: () => true, create: authed, update: authed, delete: authed }
const publishedRead = {
  read: ({ req }: { req: { user?: unknown } }) =>
    req.user ? true : { _status: { equals: 'published' } },
  create: authed,
  update: authed,
  delete: authed,
}

const slugField: Field = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: { position: 'sidebar', description: 'URL segment, e.g. my-project' },
}
const seoFields: Field[] = [
  {
    name: 'seo',
    type: 'group',
    fields: [
      { name: 'title', type: 'text', admin: { description: 'Overrides the page <title>' } },
      { name: 'description', type: 'textarea', admin: { description: 'Meta description, ~155 characters' } },
    ],
  },
]
const tagsField: Field = {
  name: 'tags',
  type: 'array',
  fields: [{ name: 'tag', type: 'text', required: true }],
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    // Brute-force protection: lock after 5 failed logins for 15 minutes.
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    // 2-hour sessions; httpOnly cookie, HTTPS-only in production.
    tokenExpiration: 2 * 60 * 60,
    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
    },
  },
  admin: { useAsTitle: 'email', group: 'Admin' },
  access: {
    read: authed,
    // No public registration: only an existing admin can create users.
    create: isAdmin,
    update: authed,
    delete: isAdmin,
    unlock: isAdmin,
  },
  hooks: {
    // Cloudflare Turnstile captcha on login + forgot-password (env-gated).
    beforeOperation: [turnstileBeforeOperation as never],
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'admin',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
    },
  ],
}

export const Media: CollectionConfig = {
  slug: 'media',
  ...publicReadTotp,
  admin: { group: 'Content' },
  access: publicRead,
  upload: {
    mimeTypes: ['image/*', 'application/pdf'],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 800, height: 600, position: 'centre' },
      { name: 'hero', width: 1600, height: 900, position: 'centre' },
    ],
  },
  fields: [{ name: 'alt', type: 'text', required: true }],
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  ...publicReadTotp,
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', '_status', 'featured', 'updatedAt'] },
  access: publishedRead,
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    { name: 'summary', type: 'textarea', required: true },
    { name: 'content', type: 'richText' },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'web',
      options: [
        { label: 'AI / Automation', value: 'ai' },
        { label: 'Web / Creative', value: 'web' },
        { label: 'Code / Learn', value: 'learn' },
      ],
    },
    tagsField,
    { name: 'liveUrl', type: 'text' },
    { name: 'repoUrl', type: 'text' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    ...seoFields,
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  ...publicReadTotp,
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'locale', '_status', 'publishedAt'] },
  access: publishedRead,
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    {
      name: 'locale',
      type: 'select',
      required: true,
      defaultValue: 'en',
      options: [
        { label: 'English', value: 'en' },
        { label: 'Bangla (বাংলা)', value: 'bn' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'content', type: 'richText', required: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    tagsField,
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    ...seoFields,
  ],
}

export const Experiments: CollectionConfig = {
  slug: 'experiments',
  ...publicReadTotp,
  admin: { useAsTitle: 'title', group: 'Content' },
  access: publicRead,
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'building',
      options: [
        { label: 'Idea', value: 'idea' },
        { label: 'Building', value: 'building' },
        { label: 'Live', value: 'live' },
        { label: 'Archived', value: 'archived' },
      ],
    },
    { name: 'link', type: 'text' },
    tagsField,
  ],
}

export const Services: CollectionConfig = {
  slug: 'services',
  ...publicReadTotp,
  admin: { useAsTitle: 'title', group: 'Content' },
  access: publicRead,
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    { name: 'description', type: 'textarea', required: true },
    { name: 'icon', type: 'text', admin: { description: 'Emoji or short symbol shown on the card' } },
    { name: 'priceLabel', type: 'text', admin: { description: 'e.g. "From $299" or "Contact for quote"' } },
    { name: 'features', type: 'array', fields: [{ name: 'feature', type: 'text', required: true }] },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  ...publicReadTotp,
  admin: { useAsTitle: 'name', group: 'Content' },
  access: publicRead,
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text' },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
  ],
}

export const Skills: CollectionConfig = {
  slug: 'skills',
  ...publicReadTotp,
  admin: { useAsTitle: 'name', group: 'Profile' },
  access: publicRead,
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'category', type: 'text', defaultValue: 'General' },
    { name: 'level', type: 'number', min: 0, max: 100, defaultValue: 70 },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

export const TimelineItems: CollectionConfig = {
  slug: 'timeline-items',
  ...publicReadTotp,
  admin: { useAsTitle: 'title', group: 'Profile' },
  access: publicRead,
  fields: [
    { name: 'year', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  custom: { totp: { disableAccessWrapper: { create: true } } },
  admin: { useAsTitle: 'subject', group: 'Inbox', defaultColumns: ['name', 'email', 'subject', 'status', 'createdAt'] },
  access: { read: authed, create: () => true, update: authed, delete: authed },
  hooks: {
    afterChange: [
      async ({ doc, operation }) => {
        if (operation === 'create') await sendContactNotification(doc)
        return doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'subject', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Read', value: 'read' },
        { label: 'Replied', value: 'replied' },
      ],
    },
  ],
}
