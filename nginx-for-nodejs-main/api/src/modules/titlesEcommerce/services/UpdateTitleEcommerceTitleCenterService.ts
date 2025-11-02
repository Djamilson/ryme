import { InvalidateCacheListTitleEcommercePaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheListTitleEcommercePaginationService'
import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import AppError from '@shared/errors/AppError'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { container, inject, injectable } from 'tsyringe'

interface IRequest {
  id: string
  title_center: boolean
}

@injectable()
class UpdateTitleEcommerceTitleCenterService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute({ id: oldId, title_center }: IRequest): Promise<any> {
    try {
      const checkTitleEcommerceExists =
        await this.titlesEcommerceRepository.findById(oldId)

      if (!checkTitleEcommerceExists) {
        throw new AppError('TitleEcommerce not exits.', 402)
      }

      const newUpdateTitleEcommerce =
        await this.titlesEcommerceRepository.update({
          id: oldId,
          updateData: { title_center },
        })

      const invalidateCacheListTitleEcommercePaginationService =
        container.resolve(InvalidateCacheListTitleEcommercePaginationService)

      const cachekeyTitleEcommerce = `titleEcommerce:${oldId}`

      await Promise.all([
        invalidateCacheListTitleEcommercePaginationService.execute(),
        this.cacheProvider.invalidate(cachekeyTitleEcommerce),
      ])

      return instanceToPlain(
        plainToInstance(TitleEcommerce, newUpdateTitleEcommerce),
      )
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { UpdateTitleEcommerceTitleCenterService }
