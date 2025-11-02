import { IDataPageDTO, IPropsUpdateData } from '@modules/__DTOS'
import { ICreateTitleEcommerceDTO } from '@modules/titlesEcommerce/dtos/ICreateTitleEcommerceDTO'
import ITotalTitlesEcommerceDTO from '@modules/titlesEcommerce/dtos/ITotalTitlesEcommerceDTO'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import AppError from '@shared/errors/AppError'
import { postgres } from '@shared/infra/prisma/lib/prismaClient'
import { TitleEcommerce } from '../entities/TitleEcommerce'

class TitlesEcommerceRepository implements ITitlesEcommerceRepository {
  private prismaRepository = postgres

  constructor() {
    this.prismaRepository
  }

  public async totalTitlesEcommerce(data: IDataPageDTO): Promise<number> {
    const { query } = data
    return this.prismaRepository.titleEcommerce.count({
      where: {
        name: {
          contains: query,
          mode: 'insensitive',
        },
      },
      orderBy: [
        {
          publisher: 'desc',
        },
        {
          created_at: 'desc',
        },
      ],
    })
  }

  public async allTitlesEcommercePagination(
    data: IDataPageDTO,
  ): Promise<ITotalTitlesEcommerceDTO | any> {
    try {
      const { page, pageSize, query } = data

      let titlesEcommerce = [] as TitleEcommerce[]

      const total = await this.totalTitlesEcommerce(data)

      if (total > 0) {
        titlesEcommerce = (await this.prismaRepository.titleEcommerce.findMany({
          skip: (page - 1) * pageSize,
          take: pageSize,
          where: {
            name: {
              contains: query,
              mode: 'insensitive',
            },
          },
          orderBy: [
            {
              publisher: 'desc',
            },
            {
              created_at: 'desc',
            },
          ],
        })) as unknown as TitleEcommerce[]
      }

      return {
        result: titlesEcommerce,
        total,
      }
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }

  public async allActiveTitleEcommerce(): Promise<TitleEcommerce[] | null> {
    const publisher = true

    const titlesEcommerce = await this.prismaRepository.titleEcommerce.findMany(
      {
        where: { publisher },
      },
    )

    return titlesEcommerce as unknown as TitleEcommerce[]
  }

  public async findById(id: string): Promise<TitleEcommerce | null> {
    const titleEcommerce =
      await this.prismaRepository.titleEcommerce.findUnique({
        where: { id },
      })
    return titleEcommerce as unknown as TitleEcommerce
  }

  public async create(data: ICreateTitleEcommerceDTO): Promise<TitleEcommerce> {
    return this.prismaRepository.titleEcommerce.create({
      data,
    }) as unknown as TitleEcommerce
  }

  public async update({
    id,
    updateData,
  }: IPropsUpdateData): Promise<TitleEcommerce> {
    const titleEcommerce = await this.prismaRepository.titleEcommerce.update({
      where: {
        id: String(id),
      },
      data: updateData,
    })
    return titleEcommerce as unknown as TitleEcommerce
  }
}

export { TitlesEcommerceRepository }
