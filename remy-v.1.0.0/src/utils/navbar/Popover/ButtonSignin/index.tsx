import Avatar from '@/components/Avatar'
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'

function ButtonSignin() {
  return (
    <div className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-white transition hover:bg-black/10">
      {/* Texto e ícone */}
      <div className="flex flex-col text-left leading-tight">
        <span className="whitespace-nowrap">olá, faça o seu login</span>
        <div className="flex items-center gap-1 text-xs text-gray-200">
          <MdOutlineKeyboardArrowDown size={18} />
          <span>ou cadastre-se</span>
        </div>
      </div>

      {/* Avatar padrão */}
      <div className="w-10">
        <Avatar src={null} />
      </div>
    </div>
  )
}

export { ButtonSignin }
