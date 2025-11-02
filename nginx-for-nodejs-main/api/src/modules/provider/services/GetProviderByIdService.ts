import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider'
import { IProvidersRepository } from '@modules/provider/repositories/IProvidersRepositories'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import AppError from '@shared/errors/AppError'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { inject, injectable } from 'tsyringe'

interface IRequest {
  providerId: string
}

@injectable()
class GetProviderByIdService {
  constructor(
    @inject('ProvidersRepository')
    private providersRepository: IProvidersRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute({ providerId }: IRequest): Promise<any> {
    try {
      const cachekey = `provider:${providerId}`

      let provider = await this.cacheProvider.recover<any>(cachekey)

      if (!provider) {
        const meProvider = await this.providersRepository.findById(providerId)

        const finallyProvider = instanceToPlain(
          plainToInstance(Provider, meProvider),
        )

        await this.cacheProvider.save(cachekey, finallyProvider)

        provider = finallyProvider
      }

      return provider
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { GetProviderByIdService }
