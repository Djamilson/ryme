import { InvalidateCacheListTitleEcommercePaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheListTitleEcommercePaginationService'
import { ICreateTitleEcommerceDTO } from '@modules/titlesEcommerce/dtos/ICreateTitleEcommerceDTO'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import AppError from '@shared/errors/AppError'
import { container, inject, injectable } from 'tsyringe'
import { TitleEcommerce } from '../infra/typeprisma/entities/TitleEcommerce'

@injectable()
class CreateTitleEcommerceService {
  constructor(
    @inject('TitlesEcommerceRepository')
    private titlesEcommerceRepository: ITitlesEcommerceRepository,
  ) {}

  async execute(data: ICreateTitleEcommerceDTO): Promise<TitleEcommerce> {
    try {
      const newTitleEcommerce =
        await this.titlesEcommerceRepository.create(data)

      const invalidateCacheListTitleEcommercePaginationService =
        container.resolve(InvalidateCacheListTitleEcommercePaginationService)

      await invalidateCacheListTitleEcommercePaginationService.execute()

      return newTitleEcommerce
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { CreateTitleEcommerceService }
