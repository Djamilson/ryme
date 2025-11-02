import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'

export default interface ITotalTitlesEcommerceDTO {
  result: TitleEcommerce[]
  total: number
}
