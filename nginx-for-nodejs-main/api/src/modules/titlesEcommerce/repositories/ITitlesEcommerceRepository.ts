import { IDataPageDTO, IPropsUpdateData } from '@modules/__DTOS'
import { ICreateTitleEcommerceDTO } from '@modules/titlesEcommerce/dtos/ICreateTitleEcommerceDTO'
import ITotalTitlesEcommerceDTO from '@modules/titlesEcommerce/dtos/ITotalTitlesEcommerceDTO'
import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'

interface ITitlesEcommerceRepository {
  allActiveTitleEcommerce(): Promise<TitleEcommerce[] | null>
  allTitlesEcommercePagination(
    data: IDataPageDTO,
  ): Promise<ITotalTitlesEcommerceDTO | any>
  findById(id: string): Promise<TitleEcommerce | null>
  create(data: ICreateTitleEcommerceDTO): Promise<TitleEcommerce>
  update({ id, updateData }: IPropsUpdateData): Promise<TitleEcommerce>
}

export { ITitlesEcommerceRepository }
