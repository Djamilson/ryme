import { getCategoryIcon } from '@/utils/getCategoryIcon'
import { v4 as uuid } from 'uuid'

export const hotelMenuList = [
  {
    id: String(uuid()),
    name: 'Início',
    slug: 'inicio',
    icon: getCategoryIcon('inicio'),
    toUpperCase: 'INÍCIO',
    href: '/',
  },
  {
    id: String(uuid()),
    name: 'Sobre Nós',
    slug: 'sobre-nos',
    icon: getCategoryIcon('sobre-nos'),
    toUpperCase: 'SOBRE NÓS',
    href: '/sobre-nos',
  },
  {
    id: String(uuid()),
    name: 'Acomodações',
    slug: 'acomodacoes',
    icon: getCategoryIcon('acomodacoes'),
    toUpperCase: 'ACOMODAÇÕES',
    href: '/acomodacoes',
  },
  {
    id: String(uuid()),
    name: 'Serviços',
    slug: 'servicos',
    icon: getCategoryIcon('servicos'),
    toUpperCase: 'SERVIÇOS',
    href: '/servicos',
  },
  {
    id: String(uuid()),
    name: 'Restaurante',
    slug: 'restaurante',
    icon: getCategoryIcon('restaurante'),
    toUpperCase: 'RESTAURANTE',
    href: '/restaurante',
  },
  {
    id: String(uuid()),
    name: 'Eventos',
    slug: 'eventos',
    icon: getCategoryIcon('eventos'),
    toUpperCase: 'EVENTOS',
    href: '/eventos',
  },
  {
    id: String(uuid()),
    name: 'Galeria',
    slug: 'galeria',
    icon: getCategoryIcon('galeria'),
    toUpperCase: 'GALERIA',
    href: '/galeria',
  },
  {
    id: String(uuid()),
    name: 'Contato',
    slug: 'contato',
    icon: getCategoryIcon('contato'),
    toUpperCase: 'CONTATO',
    href: '/contato',
  },
  {
    id: String(uuid()),
    name: 'Reservas',
    slug: 'reservas',
    icon: getCategoryIcon('reservas'),
    toUpperCase: 'RESERVAS',
    href: '/reservas',
  },
]


