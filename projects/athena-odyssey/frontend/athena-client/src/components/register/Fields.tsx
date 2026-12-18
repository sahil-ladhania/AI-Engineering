import type { ChangeEvent, ReactNode } from 'react'
import { borderFor, fieldBox } from './fieldStyles'

// Shared form controls for the registration steps.


export function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? <span id={id} className="text-sm text-err-text">{msg}</span> : null
}

interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  hint?: string
  type?: string
  autoComplete?: string
  placeholder?: string
  inputMode?: 'tel'
  maxLength?: number
  className?: string
}

export function TextField({ id, label, value, onChange, error, hint, type = 'text', className = fieldBox, ...rest }: TextFieldProps) {
  const described = [hint && `${id}-hint`, `${id}-err`].filter(Boolean).join(' ')
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[15px] font-semibold" htmlFor={id}>{label}</label>
      <input
        className={className}
        id={id}
        type={type}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={described}
        style={borderFor(error)}
        {...rest}
      />
      {hint && <span className="text-[13.5px] text-muted" id={`${id}-hint`}>{hint}</span>}
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  )
}

interface SelectFieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  children: ReactNode
}

export function SelectField({ id, label, value, onChange, error, children }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[15px] font-semibold" htmlFor={id}>{label}</label>
      <select
        className={fieldBox}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={`${id}-err`}
        style={borderFor(error)}
      >
        {children}
      </select>
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  )
}
