export interface FaqLink {
  text: string
  to: string
}

export type FaqText = string | (string | FaqLink)[]

export interface Faq {
  question: string
  answer: FaqText
  list?: FaqText[]
}

export interface FaqCategory {
  id: string
  label: string
  title: string
  faqs: Faq[]
}
