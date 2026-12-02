/**
 * PLACEHOLDER REVIEWS — replace with real Google reviews (with the reviewer's permission)
 * before going live. Set `placeholder: false` on each real review to hide the placeholder badge.
 */
export type Review = {
  author: string
  rating: number
  when: string
  text: string
  placeholder: boolean
}

export const reviews: Review[] = [
  { author: 'Reviewer name', rating: 5, when: '— date', placeholder: true, text: 'Placeholder: a guest’s words about the aloo parantha and white butter go here.' },
  { author: 'Reviewer name', rating: 4, when: '— date', placeholder: true, text: 'Placeholder: a highway traveller’s late-night dinner stop review goes here.' },
  { author: 'Reviewer name', rating: 5, when: '— date', placeholder: true, text: 'Placeholder: a family’s review of the Indian Saini Thali goes here.' },
  { author: 'Reviewer name', rating: 4, when: '— date', placeholder: true, text: 'Placeholder: a review about the chai and charpai vibe goes here.' },
  { author: 'Reviewer name', rating: 5, when: '— date', placeholder: true, text: 'Placeholder: a review praising the butter chicken and tandoori roti goes here.' },
  { author: 'Reviewer name', rating: 4, when: '— date', placeholder: true, text: 'Placeholder: a review about service and value for money goes here.' },
]
