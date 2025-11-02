import { Exclude } from 'class-transformer'

class TitleEcommerce {
  id: string
  name: string
  publisher: boolean
  title_start: string
  title_center: string
  title_end: string

  @Exclude()
  created_at: Date

  @Exclude()
  updated_at: Date
}

export { TitleEcommerce }
