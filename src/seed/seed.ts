import config from '../payload.config'
import { getPayload } from 'payload'
import { lexical } from '../lib/richtext'

async function seed() {
  const payload = await getPayload({ config })

  const existing = await payload.find({ collection: 'projects', limit: 1 })
  if (existing.totalDocs > 0) {
    console.log('Seed skipped: projects already exist. Delete content in /admin to re-seed.')
    process.exit(0)
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Tasnimul Ehsan Fahad',
      tagline: 'AI, Technology & Digital Experiments',
      ownerName: 'Tasnimul Ehsan Fahad',
      location: 'Bangladesh',
      email: 'hello@tefahad.com',
      socials: [
        { platform: 'GitHub', url: 'https://github.com/tasnimulehsan' },
        { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/tasnimulehsanfahad' },
        { platform: 'Facebook', url: 'https://www.facebook.com/tasnimulehsan.fahad' },
      ],
      seo: {
        title: 'Tasnimul Ehsan Fahad | AI, Technology & Digital Experiments',
        description: 'AI, technology, web, and digital experiments by Tasnimul Ehsan Fahad.',
      },
    },
  })

  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'Work', href: '/work' },
        { label: 'Blog', href: '/blog' },
        { label: 'Services', href: '/services' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'homepage',
    data: {
      heroEyebrow: 'Tasnimul Ehsan Fahad · Bangladesh',
      heroHeading: 'I build things worth exploring.',
      heroSubheading: 'Tech, experiments, design, and the occasional rabbit hole. Curious by default.',
      ctaLabel: 'Explore my work',
      ctaHref: '/work',
      showWork: true,
      showServices: true,
      showPosts: true,
      showTestimonials: true,
    },
  })

  const skills = ['AI', 'Python', 'JavaScript', 'Next.js', 'Cloud', 'Linux']
  for (const [i, name] of skills.entries()) {
    await payload.create({
      collection: 'skills',
      data: { name, category: 'Core', level: 70 + i * 3, order: i },
    })
  }

  const projects = [
    {
      title: 'Free AI Deals Hunter',
      slug: 'free-ai-deals-hunter',
      summary:
        'An app that hunts free AI credits, trials, student offers and discounts daily, verifies deadlines and catches, and sorts everything by expiry.',
      category: 'ai' as const,
      featured: true,
      order: 1,
      tags: [{ tag: 'AI' }, { tag: 'Automation' }, { tag: 'TinyFish' }],
      content: lexical([
        'Free AI Deals Hunter searches the web every day for genuinely free AI offers, reads the offer pages to verify deadlines, eligibility and card requirements, and presents them in a clean dashboard sorted by expiry.',
        'It includes archive/restore tracking, duplicate detection, and save/claimed states — a small tool born from a Christmas deal hunt that kept growing.',
      ]),
    },
    {
      title: 'tefahad.com — this portfolio',
      slug: 'tefahad-portfolio',
      summary:
        'A creative personal platform built with Next.js and Payload CMS: portfolio, bilingual blog, services and a WordPress-like admin I fully own.',
      category: 'web' as const,
      featured: true,
      order: 2,
      tags: [{ tag: 'Next.js' }, { tag: 'Payload CMS' }, { tag: 'Design' }],
      liveUrl: 'https://tefahad.com',
      repoUrl: 'https://github.com/tasnimulehsan/Tasnimul-Ehsan-Fahad',
      content: lexical([
        'This site is a living collection of things I build, learn, test and share — rebuilt from scratch with an internal admin dashboard so content can change without touching code.',
      ]),
    },
    {
      title: 'AI × Web Experiments',
      slug: 'ai-web-experiments',
      summary:
        'Tiny tools and useful ideas built around modern AI: agents, automation, and interactive web things where code meets curiosity.',
      category: 'learn' as const,
      featured: true,
      order: 3,
      tags: [{ tag: 'Experiments' }, { tag: 'Open Source' }, { tag: 'Learning' }],
      content: lexical([
        'Small projects made to learn, test, document and share. Turning "what if?" into working prototypes — and documenting the useful bits along the way.',
      ]),
    },
  ]
  for (const p of projects) {
    await payload.create({ collection: 'projects', data: { ...p, _status: 'published' } })
  }

  await payload.create({
    collection: 'experiments',
    data: {
      title: 'Currently obsessed: AI × Web × Open Source',
      slug: 'current-obsession',
      description: 'Turning "what if?" into small working prototypes and documenting the useful bits.',
      status: 'building',
      tags: [{ tag: 'AI' }, { tag: 'Web' }],
    },
  })

  const services = [
    {
      title: 'AI Automation & Agents',
      slug: 'ai-automation',
      icon: '🤖',
      description: 'Practical AI workflows, agents and integrations that save real time.',
      priceLabel: 'Contact for quote',
      order: 1,
      features: [{ feature: 'AI chatbots & assistants' }, { feature: 'Workflow automation' }, { feature: 'API integrations' }],
    },
    {
      title: 'Websites & Web Apps',
      slug: 'web-apps',
      icon: '🌐',
      description: 'Fast, creative, SEO-friendly websites and web apps with an admin you can actually use.',
      priceLabel: 'Contact for quote',
      order: 2,
      features: [{ feature: 'Next.js development' }, { feature: 'CMS & admin dashboards' }, { feature: 'Performance & SEO' }],
    },
    {
      title: 'Creative Experiments',
      slug: 'creative-experiments',
      icon: '🧪',
      description: 'Interactive prototypes and digital experiments where code meets curiosity.',
      priceLabel: 'Let’s talk',
      order: 3,
      features: [{ feature: 'Interactive prototypes' }, { feature: 'Data visualisation' }, { feature: 'Rapid MVPs' }],
    },
  ]
  for (const s of services) await payload.create({ collection: 'services', data: s })

  const testimonials = [
    {
      name: 'Demo Client',
      role: 'Founder, Example Startup',
      quote: 'Demo testimonial — replace me in the admin with a real review. Tasnimul turned a vague idea into a working product fast.',
      rating: 5,
    },
    {
      name: 'Demo Collaborator',
      role: 'Developer',
      quote: 'Demo testimonial — curious, careful, and always exploring the "oh, I didn’t know that" hiding inside technology.',
      rating: 5,
    },
  ]
  for (const t of testimonials) await payload.create({ collection: 'testimonials', data: t })

  const timeline = [
    { year: '2022', title: 'Started the journey', description: 'Joined GitHub and began exploring software, web and open source.', order: 1 },
    { year: '2024', title: 'First portfolio', description: 'Shipped the first version of my personal site and kept iterating.', order: 2 },
    { year: '2026', title: 'AI × Web × Open Source', description: 'Building AI tools, experiments and this platform — documenting the useful bits.', order: 3 },
  ]
  for (const t of timeline) await payload.create({ collection: 'timeline-items', data: t })

  await payload.create({
    collection: 'posts',
    data: {
      title: 'Hello, new tefahad.com',
      slug: 'hello-new-tefahad',
      locale: 'en',
      excerpt: 'Why I rebuilt my portfolio from scratch with Next.js and Payload CMS — and what I am building next.',
      publishedAt: new Date().toISOString(),
      tags: [{ tag: 'Meta' }, { tag: 'Next.js' }],
      content: lexical([
        'This site is a living collection of things I build, learn, test, and share. I rebuilt it from scratch so I can publish projects, experiments and notes from my own admin dashboard — no code changes needed.',
        'Expect posts about AI tools, web technology, open source, and the occasional rabbit hole. Curious by default.',
      ]),
      _status: 'published',
    },
  })

  await payload.create({
    collection: 'posts',
    data: {
      title: 'আমার নতুন পোর্টফোলিওতে স্বাগতম',
      slug: 'welcome-bangla',
      locale: 'bn',
      excerpt: 'নতুন tefahad.com-এ স্বাগতম — AI, ওয়েব আর ডিজিটাল এক্সপেরিমেন্ট নিয়ে আমার যাত্রা এখানেই লিখব।',
      publishedAt: new Date().toISOString(),
      tags: [{ tag: 'বাংলা' }, { tag: 'Meta' }],
      content: lexical([
        'আমি তাসনিমুল এহসান ফাহাদ। প্রযুক্তি, AI আর ওয়েব নিয়ে এক্সপেরিমেন্ট করতে ভালোবাসি। এই ব্লগে বাংলাতেও লিখব — শেখা, বানানো আর আবিষ্কারের গল্প।',
        'কৌতূহলই আমার ডিফল্ট সেটিং। সাথে থাকুন!',
      ]),
      _status: 'published',
    },
  })

  console.log('Seed complete: globals, skills, 3 projects, services, testimonials, timeline, 2 posts.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
