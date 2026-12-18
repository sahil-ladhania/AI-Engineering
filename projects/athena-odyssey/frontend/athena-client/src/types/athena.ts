export type Theme = 'dark' | 'light'

export interface SpokenWord {
  t: string // the word
  d: number // delay before it appears, ms
}

export interface GuideLine {
  id: string
  text: string
  label: string
  words: SpokenWord[]
}

export interface AskMessage {
  from: 'you' | 'athena'
  text: string
  words: SpokenWord[]
}

export interface Candle {
  x: number
  o: number
  c: number
  h: number
  l: number
}
