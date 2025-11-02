import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import { inject, injectable } from 'tsyringe'

@injectable()
class AllActiveTitlesEcommerceService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  async execute(): Promise<TitleEcommerce[] | null> {
    const cachekey = `allActiveTitlesEcommerce`

    let allActiveTitlesEcommerce =
      await this.cacheProvider.recover<any>(cachekey)

    if (!allActiveTitlesEcommerce) {
      const activeTitlesEcommece =
        await this.titlesEcommerceRepository.allActiveTitleEcommerce()

      allActiveTitlesEcommerce = activeTitlesEcommece

      await this.cacheProvider.save(cachekey, activeTitlesEcommece)
    }

    return allActiveTitlesEcommerce
  }
}

export { AllActiveTitlesEcommerceService }
