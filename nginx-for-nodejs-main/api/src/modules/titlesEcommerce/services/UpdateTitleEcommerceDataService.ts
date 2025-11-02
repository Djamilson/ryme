import { InvalidateCacheListTitleEcommercePaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheListTitleEcommercePaginationService'
import { TitleEcommerce } from '@modules/titlesEcommerce/infra/typeprisma/entities/TitleEcommerce'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import AppError from '@shared/errors/AppError'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { container, inject, injectable } from 'tsyringe'

interface IRequest {
  id: string
  name: string
  title_start: string
  title_center: string
  title_end: string
}

@injectable()
class UpdateTitleEcommerceDataService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,
  ) {}

  public async execute({
    id: oldId,
    name,
    title_start,
    title_center,
    title_end,
  }: IRequest): Promise<any> {
    try {
      const checkTitleEcommerceExists =
        await this.titlesEcommerceRepository.findById(oldId)

      if (!checkTitleEcommerceExists) {
        throw new AppError('TitleEcommerce not exits.', 402)
      }

      const newUpdateTitleEcommerce =
        await this.titlesEcommerceRepository.update({
          id: oldId,
          updateData: {
            name,
            title_start,
            title_center,
            title_end,
          },
        })

      const invalidateCacheListTitleEcommercePaginationService =
        container.resolve(InvalidateCacheListTitleEcommercePaginationService)

      await invalidateCacheListTitleEcommercePaginationService.execute()

      return instanceToPlain(
        plainToInstance(TitleEcommerce, newUpdateTitleEcommerce),
      )
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { UpdateTitleEcommerceDataService }
