import aiBackground from './assets/ai-background.png'
import salesReview from './assets/sales-review.png'

export interface Service {
  number: string
  title: string
  description?: string
  background?: string
  preview?: { src: string; alt: string }
}

export const services: readonly Service[] = [
  {
    number: '01',
    title: 'AI & Intelligent Systems',
    description: 'Practical generative AI that connects your data and automates workflows.',
    background: aiBackground,
    preview: {
      src: salesReview,
      alt: 'An AI assistant explains a quarterly revenue decline using sales and renewal records.',
    },
  },
  { number: '02', title: 'Product Engineering' },
  { number: '03', title: 'Cloud & DevOps' },
  { number: '04', title: 'Enterprise Solutions' },
  { number: '05', title: 'Hire Engineers' },
]
