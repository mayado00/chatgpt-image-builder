import ko from '../i18n/ko'
import en from '../i18n/en'

const styleDescriptions = {
  minimalist: 'minimalist design with ample white space, clean typography, and restrained color palette',
  modern: 'modern corporate design, sleek geometric shapes, professional sans-serif fonts, clean lines',
  vintage: 'vintage retro style with aged textures, serif fonts, muted warm colors, distressed effects',
  neon: 'neon cyberpunk aesthetic with glowing fluorescent colors, dark background, futuristic elements',
  elegant: 'elegant luxury design with gold accents, refined serif fonts, sophisticated ornamental details',
  pop: 'pop art style with bold contrasting colors, comic-book-inspired graphics, playful patterns',
  watercolor: 'watercolor illustration style with soft washes, hand-painted textures, organic flowing shapes',
  photo: 'photorealistic high-resolution style, cinematic lighting, professional photography quality',
}

const posterTypeContext = {
  event: 'event poster for a professional conference or seminar',
  concert: 'concert or live performance promotional poster',
  exhibition: 'art exhibition or gallery event poster',
  promotion: 'sales promotion or product launch advertisement',
  social: 'social media content graphic',
  education: 'educational program or recruitment announcement',
  wedding: 'wedding invitation or celebration card',
  restaurant: 'restaurant or food menu promotional material',
}

const layoutDescriptions = {
  centered: 'centered symmetrical composition with text in the middle',
  top_heavy: 'top-heavy layout with main visual on top and text below',
  split: 'left-right split layout dividing image and text areas',
  diagonal: 'dynamic diagonal composition creating visual movement',
  frame: 'decorative frame or border enclosing the content',
}

const textPlacementDescriptions = {
  center: 'text placed prominently in the center',
  top: 'text positioned at the top of the image',
  bottom: 'text anchored to the bottom area',
  left: 'text aligned to the left side',
  overlay: 'text overlaid on the visual with semi-transparent background',
}

const colorSchemeDescriptions = {
  vibrant: 'vibrant bold colors (reds, yellows, greens, blues, purples)',
  pastel: 'soft pastel color palette (light pinks, yellows, greens, blues)',
  monochrome: 'monochrome palette with black, white, and grays',
  warm: 'warm earth-toned palette (deep oranges, browns, ambers)',
  cool: 'cool-toned palette (navy, royal blue, sky blue)',
  earth: 'natural earth tones (forest green, terracotta, olive)',
  dark: 'dark moody palette (deep blacks, navy, midnight blue with accent red)',
}

export function generatePrompt(state, lang = 'ko') {
  const t = lang === 'ko' ? ko : en
  const { posterType, style, details, options } = state

  const parts = []

  // Core instruction
  parts.push(`Create a high-quality ${posterTypeContext[posterType] || 'poster'} image.`)

  // Style
  if (style && styleDescriptions[style]) {
    parts.push(`Design style: ${styleDescriptions[style]}.`)
  }

  // Layout & composition
  if (options.layout && layoutDescriptions[options.layout]) {
    parts.push(`Layout: ${layoutDescriptions[options.layout]}.`)
  }

  // Text placement
  if (options.textPlacement && textPlacementDescriptions[options.textPlacement]) {
    parts.push(`Text placement: ${textPlacementDescriptions[options.textPlacement]}.`)
  }

  // Color scheme
  if (options.colorScheme === 'custom' && options.customColors) {
    parts.push(`Color palette: ${options.customColors}.`)
  } else if (options.colorScheme && colorSchemeDescriptions[options.colorScheme]) {
    parts.push(`Color palette: ${colorSchemeDescriptions[options.colorScheme]}.`)
  }

  // Size
  const sizeMap = { portrait_2x3: '2:3 portrait', square: '1:1 square', story: '9:16 vertical', landscape: '16:9 landscape', a4: 'A4 portrait (210x297mm)' }
  if (options.size && sizeMap[options.size]) {
    parts.push(`Aspect ratio: ${sizeMap[options.size]}.`)
  }

  // Event details → text content
  const textElements = []
  if (details.title) textElements.push(`main title: "${details.title}"`)
  if (details.subtitle) textElements.push(`subtitle: "${details.subtitle}"`)
  if (details.date) textElements.push(`date: "${details.date}"`)
  if (details.time) textElements.push(`time: "${details.time}"`)
  if (details.venue) textElements.push(`venue: "${details.venue}"`)
  if (details.organizer) textElements.push(`organizer: "${details.organizer}"`)
  if (details.extra) textElements.push(`additional info: "${details.extra}"`)

  if (textElements.length > 0) {
    parts.push(`Include the following text elements — ${textElements.join(', ')}.`)
  }

  // Free description
  if (details.description) {
    parts.push(`Additional creative direction: ${details.description}.`)
  }

  // Mood keywords
  if (options.mood) {
    parts.push(`Overall mood: ${options.mood}.`)
  }

  // Quality modifiers
  parts.push('High resolution, print-ready quality, professional graphic design, visually striking composition. All text must be clearly legible with proper hierarchy and spacing.')

  return parts.join('\n\n')
}
