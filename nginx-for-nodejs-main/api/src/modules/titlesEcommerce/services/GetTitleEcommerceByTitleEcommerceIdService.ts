import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import { inject, injectable } from 'tsyringe'
import { ITitlesEcommerceRepository } from '../repositories/ITitlesEcommerceRepository'

@injectable()
class GetTitleEcommerceByTitleEcommerceIdService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  async execute(id: string): Promise<any> {
    const cachekey = `titleEcommerce:${id}`

    let titleEcommerce = await this.cacheProvider.recover<any>(cachekey)

    if (!titleEcommerce) {
      const activeTitlesEcommece =
        await this.titlesEcommerceRepository.findById(id)

      titleEcommerce = activeTitlesEcommece

      await this.cacheProvider.save(cachekey, activeTitlesEcommece)
    }

    return titleEcommerce
  }
}

export { GetTitleEcommerceByTitleEcommerceIdService }
