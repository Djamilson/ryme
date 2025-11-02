import { InvalidateAllCacheProviderPaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateAllCacheProviderPaginationService'
import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider'
import { IProvidersRepository } from '@modules/provider/repositories/IProvidersRepositories'
import AppError from '@shared/errors/AppError'
import { container, inject, injectable } from 'tsyringe'

type IProps = {
  providerId: string
  name: string
  email: string
  phone: string
}

@injectable()
class UpdateAllDataProviderService {
  constructor(
    @inject('ProvidersRepository')
    private providersRepository: IProvidersRepository,
  ) {}

  async execute({
    providerId,
    name,
    email,
    phone,
  }: IProps): Promise<Provider | undefined> {
    const providerExists = await this.providersRepository.findById(providerId)

    if (!providerExists) {
      throw new AppError('Provider not exits.', 402)
    }

    const newUpdateTProvider = await this.providersRepository.update({
      id: providerId,
      updateData: {
        name,
        email,
        phone,
      },
    })

    const invalidateAllCacheProviderPaginationService = container.resolve(
      InvalidateAllCacheProviderPaginationService,
    )

    await invalidateAllCacheProviderPaginationService.execute()

    return newUpdateTProvider
  }
}

export { UpdateAllDataProviderService }
