import cn from '@/utils/cn'
import { ElementType } from 'react'
import { FieldErrors } from 'react-hook-form'

interface IInputLabelProps {
  errors: FieldErrors
  label: string
  name: string
  iconPrimary?: ElementType
  masker?: string
  classNameLabel?: string
  classNameLabelPeerPlaceholder?: string
}

export function InputLabel({
  label,
  errors,
  iconPrimary,
  name,
  masker,
  classNameLabel,
  classNameLabelPeerPlaceholder,
}: IInputLabelProps) {
  const hasIconOrMask = !!(iconPrimary || masker)

  return (
    <label
      htmlFor={name}
      className={cn(
        // base (mantendo proporção e cor original)
        'absolute top-5 z-10 origin-[0] transform text-[15px] font-medium text-neutral-500 transition-all duration-150 ease-in-out',

        // posição horizontal (mantém os mesmos espaçamentos)
        hasIconOrMask ? classNameLabel || 'left-2' : 'left-4',

        // estado flutuante (como no original)
        '-translate-y-11',
        hasIconOrMask ? '-translate-x-2' : '-translate-x-4',

        // placeholder visível (volta à posição inicial)
        hasIconOrMask
          ? classNameLabelPeerPlaceholder || 'peer-placeholder-shown:translate-x-12'
          : 'peer-placeholder-shown:translate-x-0',

        // comportamento padrão ao mostrar placeholder
        'peer-placeholder-shown:-translate-y-2 peer-placeholder-shown:scale-100',

        // foco no campo
        hasIconOrMask
          ? 'peer-focus:-translate-x-2 peer-focus:text-[15px]'
          : 'peer-focus:-translate-x-4',
        'peer-focus:-translate-y-11 peer-focus:scale-75',

        // cor dinâmica (erro mantém vermelho, caso contrário cor neutra)
        errors?.[name] ? 'text-rose-500' : 'text-neutral-500',
      )}
    >
      {label}
    </label>
  )
}
