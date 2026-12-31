import { ELanguages } from '../types'

export interface HeroProps {
  heading: string
  text: string
  description: string
  address: string
  reset?: string
  instructions?: string
  language: ELanguages
}

// Server-side minimal hero config that doesn't import translations
// This prevents bundling the 10k-line translations object into server chunks
// Actual translated text will be hydrated client-side

const serverHeroConfig: Record<string, (language: ELanguages) => HeroProps> = {
  '/': (language) => ({
    heading: 'Welcome',
    text: 'React Site',
    description: 'Welcome to the React Site',
    address: '',
    language,
  }),
  '/portfolio': (language) => ({
    heading: 'Portfolio',
    text: 'ReactJS',
    description: 'Portfolio of ReactJS projects',
    address: 'portfolio',
    language,
    instructions: 'Try dragging the blobs',
  }),
  /* Temporarily disable the hair salon Hero config.
  '/portfolio/salon': (language) => ({
    heading: 'Hair Salon Website',
    text: 'React, Node.js, Express, MySQL, Sequelize',
    description: 'A hair salon website built with React and Node.js',
    address: 'salon',
    language,
  }),
  */
  '/portfolio/composer': (language) => ({
    heading: 'Composer Olli Santa',
    text: 'React, Node.js, Express, MongoDB',
    description: 'A composer portfolio website built with React and Node.js',
    address: 'composer',
    language,
  }),
  '/portfolio/blob': (language) => ({
    heading: 'Blobs',
    text: 'Blob App',
    description: 'A web app for creating abstract blob-based artwork',
    address: 'blob',
    language,
    instructions: 'Try dragging the blobs',
  }),
  '/portfolio/draganddrop': (language) => ({
    heading: 'Drag and Drop',
    text: '',
    description: 'A drag and drop interface demo',
    address: 'draganddrop',
    language,
    instructions: 'Try dragging the blobs',
  }),
  '/portfolio/todo': (language) => ({
    heading: 'Todo App',
    text: 'Get organized, one task at a time',
    description: 'A simple todo application built with React',
    address: 'todo',
    language,
  }),
  '/portfolio/select': (language) => ({
    heading: 'Custom Select',
    text: '',
    description: 'A custom select component demo',
    address: 'select',
    language,
  }),
  '/portfolio/form': (language) => ({
    heading: 'Multistep Form',
    text: '',
    description: 'A multistep form built with React',
    address: 'form',
    language,
  }),
  '/portfolio/jokes': (language) => ({
    heading: "The Comedian's Companion",
    text: 'A joke generator for the comically inclined',
    description: 'A joke generator web app built with React',
    address: 'jokes',
    language,
    reset: 'Reset',
    instructions: 'Try tapping the shapes',
  }),
  '/portfolio/quiz': (language) => ({
    heading: 'Quiz App',
    text: 'Test your knowledge',
    description: 'A quiz application built with React',
    address: 'quiz',
    language,
    instructions: 'Try tapping the shapes',
  }),
  '/portfolio/colors': (language) => ({
    heading: 'Color Accessibility',
    text: 'WCAG Contrast Checker Tool',
    description: 'A tool to check color contrast for accessibility',
    address: 'colors',
    language,
  }),
  '/portfolio/memory': (language) => ({
    heading: 'Memory Game',
    text: 'Memory game intro',
    description: 'A memory game built with React',
    address: 'memory',
    language,
  }),
  '/portfolio/media': (language) => ({
    heading: 'Media',
    text: 'Media with quotes or poems',
    description: 'A media gallery application built with React',
    address: 'media',
    language,
  }),
  '/contact': (language) => ({
    heading: 'Contact',
    text: "Let's collaborate",
    description: 'Get in touch with us',
    address: 'contact',
    language,
  }),
  '/cart': (language) => ({
    heading: 'Shopping Cart',
    text: '',
    description: 'Your shopping cart',
    address: 'cart',
    language,
  }),
  '/store': (language) => ({
    heading: 'Store',
    text: 'Webpages and graphic design',
    description: 'Our online store for webpages and graphic design',
    address: 'store',
    language,
  }),
  '/disclaimer': (language) => ({
    heading: 'Privacy and Security Disclaimer',
    text: 'Last updated: 2024/10/20',
    description: 'Important information about privacy and security',
    address: 'disclaimer',
    language,
  }),
  '/terms': (language) => ({
    heading: 'Terms of Service',
    text: 'Last updated: 2024/10/20',
    description: 'Terms and conditions for using our services',
    address: 'terms',
    language,
  }),
  '/orders': (language) => ({
    heading: 'Orders',
    text: '',
    description: 'View your orders and order history',
    address: 'orders',
    language,
  }),
  '/edit': (language) => ({
    heading: 'User Edit',
    text: 'Edit user settings',
    description: 'Modify your user settings',
    address: 'edit',
    language,
  }),
  '/test': (language) => ({
    heading: 'Test Page',
    text: '',
    description: 'A test page for development purposes',
    address: 'test',
    language,
  }),
}

export function getHeroProps(
  pathname: string,
  displayPath: string,
  language: ELanguages
): HeroProps {
  const normalize = (p: string) => {
    if (!p) return '/'
    if (p === '/') return '/'
    return p.replace(/\/+$/g, '').replace(/\/$/, '') || '/'
  }

  const normPath = normalize(pathname)
  const normDisplay = normalize(displayPath)

  const tryExact = (p: string) => serverHeroConfig[p]

  let configFn = tryExact(normDisplay) ?? tryExact(normPath)

  if (!configFn) {
    const keys = Object.keys(serverHeroConfig).sort(
      (a, b) => b.length - a.length
    )
    const match = keys.find((k) => {
      if (k === '/') return false
      return (
        normPath === k ||
        normPath.startsWith(k + '/') ||
        normDisplay === k ||
        normDisplay.startsWith(k + '/')
      )
    })
    configFn = match ? serverHeroConfig[match] : serverHeroConfig['/']
  }

  return configFn(language)
}
