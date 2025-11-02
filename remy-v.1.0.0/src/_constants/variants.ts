import type { Variants } from 'framer-motion'

/**
 * Direções válidas para animações.
 */
type Direction = 'up' | 'down' | 'left' | 'right'

/**
 * Propriedades aceitas pelos efeitos de entrada (fadeIn).
 */
type IFadeInProps = {
  direction: Direction
  delay: number
  size?: number
}

/**
 * Efeito genérico de fade-in com direção, atraso e deslocamento configuráveis.
 */
export const fadeIn = ({ direction, delay, size = 80 }: IFadeInProps): Variants => {
  return {
    hidden: {
      y: direction === 'up' ? size : direction === 'down' ? -size : 0,
      x: direction === 'left' ? size : direction === 'right' ? -size : 0,
      opacity: 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 1.2,
        delay,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  }
}

/**
 * Variação para animação de logos na home — deslocamento menor e comportamento idêntico.
 */
export const fadeInLogoHome = ({ direction, delay }: IFadeInProps): Variants => {
  return {
    hidden: {
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
      opacity: 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 1.2,
        delay,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  }
}

/**
 * Exemplo de uso:
 *
 * import { motion } from 'framer-motion'
 * import { fadeIn } from '@/_constants/variants'
 *
 * export default function Example() {
 *   return (
 *     <motion.div
 *       variants={fadeIn({ direction: 'down', delay: 0.2 })}
 *       initial="hidden"
 *       whileInView="show"
 *       viewport={{ once: false, amount: 0.6 }}
 *       className="p-4 text-center"
 *     >
 *       <h1>Exemplo de animação</h1>
 *     </motion.div>
 *   )
 * }
 */
