export const colorSchemes = [
  { id: 'vibrant', colors: ['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6'] },
  { id: 'pastel', colors: ['#fecaca','#fde68a','#bbf7d0','#bfdbfe','#ddd6fe'] },
  { id: 'monochrome', colors: ['#111827','#374151','#6b7280','#d1d5db','#f9fafb'] },
  { id: 'warm', colors: ['#7c2d12','#c2410c','#ea580c','#f97316','#fdba74'] },
  { id: 'cool', colors: ['#1e3a5f','#1e40af','#3b82f6','#60a5fa','#93c5fd'] },
  { id: 'earth', colors: ['#78350f','#92400e','#a16207','#65a30d','#166534'] },
  { id: 'dark', colors: ['#0f0f0f','#1a1a2e','#16213e','#0f3460','#e94560'] },
  { id: 'custom', colors: [] },
]

export const sizes = [
  { id: 'portrait_2x3', ratio: '2:3', w: 800, h: 1200 },
  { id: 'square', ratio: '1:1', w: 1080, h: 1080 },
  { id: 'story', ratio: '9:16', w: 1080, h: 1920 },
  { id: 'landscape', ratio: '16:9', w: 1920, h: 1080 },
  { id: 'a4', ratio: '210:297', w: 2480, h: 3508 },
]

export const layouts = ['centered','top_heavy','split','diagonal','frame']
export const textPlacements = ['center','top','bottom','left','overlay']
