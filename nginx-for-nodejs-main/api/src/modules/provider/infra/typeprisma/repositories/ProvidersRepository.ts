import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider';
import {
  IProvidersRepository,
  ITotalProviderDTO,
} from '@modules/provider/repositories/IProvidersRepositories';
import { IDataPageDTO, IPropsUpdateData } from '@modules/__DTOS';
import { postgres } from '@shared/infra/prisma/lib/prismaClient';

import { ICreateProviderDTO } from '@modules/provider/dtos/ICreateProviderDTO';

import { Provider as ProviderPrisma } from '../../../../../../prisma/generated/postgres';

class ProvidersRepository implements IProvidersRepository {
  private prismaRepository = postgres;

  constructor() {
    this.prismaRepository;
  }

  async totalRegister(query: string): Promise<number> {
    const result = await this.prismaRepository.provider.count({
      where: {
        name: {
          contains: query,
          mode: 'insensitive',
        },
      },
    });

    return result;
  }

  public async allProviderPagination(
    data: IDataPageDTO,
  ): Promise<ITotalProviderDTO> {
    const { page, pageSize, query } = data;

    let providers = [] as ProviderPrisma[];

    const total = await this.totalRegister(query);

    if (total > 0) {
      providers = await this.prismaRepository.provider.findMany({
        skip: (page - 1) * pageSize,
        take: pageSize,
        where: {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },

        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          updated_at: true,
          created_at: true,
        },
        orderBy: {
          created_at: 'desc',
        },
      });
    }

    return {
      result: providers as unknown as Provider[],
      total,
    };
  }
  public async findById(id: string): Promise<Provider | null> {
    const provider = await this.prismaRepository.provider.findUnique({
      where: { id },
    });
    return provider as unknown as Provider;
  }

  public async create(data: ICreateProviderDTO): Promise<Provider> {
    return this.prismaRepository.provider.create({
      data,
    }) as unknown as Provider;
  }

  public async update({ id, updateData }: IPropsUpdateData): Promise<Provider> {
    const provider = await this.prismaRepository.provider.update({
      where: {
        id: String(id),
      },
      data: updateData,
    });
    return provider as unknown as Provider;
  }
}

export { ProvidersRepository };
