import { ElementType } from 'react'
import { HiHome } from 'react-icons/hi2'
import { MdOutlineRoomService, MdOutlineContactPhone, MdOutlineEvent, MdRestaurantMenu, MdOutlineSpa, MdOutlineHotel } from 'react-icons/md'
import { FaSwimmer, FaPhotoVideo, FaMapMarkedAlt, FaRegCalendarCheck } from 'react-icons/fa'
import { GiBunkBeds, GiCampCookingPot, GiHotMeal, GiPalmTree } from 'react-icons/gi'
import { RiUserStarLine, RiDashboardLine, RiMapPinLine } from 'react-icons/ri'
import { FcMediumPriority } from 'react-icons/fc'

export function getCategoryIcon(type: string): ElementType {
  const helpers: { [key: string]: ElementType } = {
    inicio: HiHome, // Página inicial
    acomodacoes: MdOutlineHotel, // Quartos e suítes
    servicos: MdOutlineRoomService, // Serviços gerais do hotel
    spa: MdOutlineSpa, // Spa e bem-estar
    restaurante: MdRestaurantMenu, // Restaurante e bar
    eventos: MdOutlineEvent, // Eventos e reuniões
    galeria: FaPhotoVideo, // Galeria de fotos
    piscina: FaSwimmer, // Piscina e lazer
    reservas: FaRegCalendarCheck, // Reservas online
    contato: MdOutlineContactPhone, // Página de contato
    mapa: FaMapMarkedAlt, // Localização do hotel
    experiencia: GiPalmTree, // Experiências / passeios
    gourmet: GiHotMeal, // Gastronomia
    chef: GiCampCookingPot, // Cozinha do chef
    premium: RiUserStarLine, // Área exclusiva / premium
    dashboard: RiDashboardLine, // Admin / conta
    endereco: RiMapPinLine, // Endereço ou localização
  }

  const type1: ElementType = helpers[type] || FcMediumPriority
  return type1
}
