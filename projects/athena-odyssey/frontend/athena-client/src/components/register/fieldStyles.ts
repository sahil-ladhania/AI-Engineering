// Class strings shared by the registration form controls.
export const fieldBox = 'h-[52px] px-4 rounded-xl bg-field text-ink text-base box-border w-full'
export const stepHead = 'm-0 font-serif font-medium text-[length:clamp(30px,3vw,40px)] leading-[1.1]'

export const borderFor = (err?: string) => ({ border: `1px solid ${err ? 'var(--down)' : 'var(--fieldLine)'}` })
