import { IInfoDTO } from '@modules/__DTOS'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import { instanceToPlain, plainToInstance } from 'class-transformer'
import { inject, injectable } from 'tsyringe'
import { Provider } from '../infra/typeprisma/entities/Provider'
import { IProvidersRepository } from '../repositories/IProvidersRepositories'

interface IProvidersReturn {
  providers: any
  info: IInfoDTO
}

export type IProviderRequest = {
  page: number
  pageSize: number
  query: string
}

@injectable()
class AllProviderPaginationService {
  constructor(
    @inject('ProvidersRepository')
    private providersRepository: IProvidersRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute({
    page,
    pageSize,
    query,
  }: IProviderRequest): Promise<IProvidersReturn> {
    const cachekeyProviders = `providers:${page}-${pageSize}-${query}`

    let providers = await this.cacheProvider.recover<any>(cachekeyProviders)

    if (!providers) {
      const { result, total } =
        await this.providersRepository.allProviderPagination({
          page,
          pageSize,
          query,
        })

      const pages = Math.ceil(total / pageSize)

      const info = { page, pages, total, limit: pageSize }

      const finallyProviders = {
        providers: instanceToPlain(plainToInstance(Provider, result)),
        info,
      }

      await this.cacheProvider.save(cachekeyProviders, finallyProviders)

      providers = finallyProviders
    }

    return providers
  }
}

export { AllProviderPaginationService }
