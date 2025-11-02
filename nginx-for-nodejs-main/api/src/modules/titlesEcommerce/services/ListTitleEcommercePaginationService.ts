import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { inject, injectable } from 'tsyringe'

interface IRequest {
  page: number
  pageSize: number
  query: string
}

@injectable()
class ListTitleEcommercePaginationService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute({ page, pageSize, query }: IRequest): Promise<any> {
    const cachekey = `titlesEcommerce:${page}-${query}`

    let titlesEcommerce = await this.cacheProvider.recover<any>(cachekey)

    if (!titlesEcommerce) {
      const { result, total } =
        await this.titlesEcommerceRepository.allTitlesEcommercePagination({
          page,
          pageSize,
          query,
        })

      const pages = Math.ceil(total / pageSize)

      const info = { page, pages, total, limit: pageSize }

      const meTitlesEcommerce = {
        titlesEcommerce: instanceToPlain(
          plainToInstance(TitleEcommerce, result),
        ),
        info,
      }

      titlesEcommerce = meTitlesEcommerce

      await this.cacheProvider.save(cachekey, meTitlesEcommerce)
    }

    return titlesEcommerce
  }
}

export { ListTitleEcommercePaginationService }
