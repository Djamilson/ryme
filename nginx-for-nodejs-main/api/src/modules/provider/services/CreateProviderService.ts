import { InvalidateAllCacheProviderPaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateAllCacheProviderPaginationService'
import { ICreateProviderDTO } from '@modules/provider/dtos/ICreateProviderDTO'
import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider'
import { IProvidersRepository } from '@modules/provider/repositories/IProvidersRepositories'
import { container, inject, injectable } from 'tsyringe'

@injectable()
class CreateProviderService {
  constructor(
    @inject('ProvidersRepository')
    private providersRepository: IProvidersRepository,
  ) {}

  async execute({
    name,
    email,
    phone,
  }: ICreateProviderDTO): Promise<Provider | undefined> {
    const myProvider = await this.providersRepository.create({
      name,
      email,
      phone,
    })

    const invalidateAllCacheProviderPaginationService = container.resolve(
      InvalidateAllCacheProviderPaginationService,
    )

    await invalidateAllCacheProviderPaginationService.execute()

    return myProvider
  }
}

export { CreateProviderService }
