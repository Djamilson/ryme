import { InvalidateAllCacheProviderPaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateAllCacheProviderPaginationService'
import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider'
import { IProvidersRepository } from '@modules/provider/repositories/IProvidersRepositories'
import AppError from '@shared/errors/AppError'
import { container, inject, injectable } from 'tsyringe'

type IProps = {
  providerId: string
  email: string
}

@injectable()
class UpdateEmailProviderService {
  constructor(
    @inject('ProvidersRepository')
    private providersRepository: IProvidersRepository,
  ) {}

  async execute({ providerId, email }: IProps): Promise<Provider | undefined> {
    try {
      const providerExists = await this.providersRepository.findById(providerId)

      if (!providerExists) {
        throw new AppError('Provider not exits.', 402)
      }

      const newUpdateTProvider = await this.providersRepository.update({
        id: providerId,
        updateData: {
          email,
        },
      })

      const invalidateAllCacheProviderPaginationService = container.resolve(
        InvalidateAllCacheProviderPaginationService,
      )

      await invalidateAllCacheProviderPaginationService.execute()

      return newUpdateTProvider
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { UpdateEmailProviderService }
