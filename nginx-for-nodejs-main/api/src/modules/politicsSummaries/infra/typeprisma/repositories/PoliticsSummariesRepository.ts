import { ICreatePoliticSummaryDTO } from '@modules/politicsSummaries/dtos/ICreatePoliticSummaryDTO';
import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import { IPropsUpdateData } from '@modules/__DTOS';
import { postgres } from '@shared/infra/prisma/lib/prismaClient';

class PoliticsSummariesRepository implements IPoliticsSummariesRepository {
  private prismaRepository = postgres;

  constructor() {
    this.prismaRepository;
  }

  public async findByTitle(title: string): Promise<PoliticSummary | null> {
    const politicSummary = await this.prismaRepository.politicSummary.findFirst(
      {
        where: { title: { equals: title, mode: 'insensitive' } },
      },
    );
    return politicSummary as unknown as PoliticSummary;
  }

  public async findById(id: string): Promise<PoliticSummary | null> {
    const politicSummary =
      await this.prismaRepository.politicSummary.findUnique({
        where: { id },
      });
    return politicSummary as unknown as PoliticSummary;
  }

  public async allPoliticsSummaries(): Promise<PoliticSummary[] | null> {
    const politicsSummaries =
      await this.prismaRepository.politicSummary.findMany({
        select: {
          id: true,
          title: true,
          status: true,
          sub_title: true,

          politics_summaries_items: {
            where: {
              status: true,
            },
            select: {
              id: true,
              status: true,
              description: true,
              politic_summary_id: true,
            },
            orderBy: {
              description: 'asc',
            },
          },
        },
        orderBy: {
          title: 'asc',
        },
      });
    return politicsSummaries as unknown as PoliticSummary[];
  }

  public async allPoliticsSummariesEcommerce(): Promise<
    PoliticSummary[] | null
  > {
    const status = true;

    const politicsSummaries =
      await this.prismaRepository.politicSummary.findMany({
        where: {
          status,
        },
        select: {
          id: true,
          title: true,
          status: true,
          sub_title: true,

          politics_summaries_items: {
            where: {
              status,
            },
            select: {
              id: true,
              status: true,
              description: true,
              politic_summary_id: true,
            },
            orderBy: {
              description: 'asc',
            },
          },
        },
      });
    return politicsSummaries as unknown as PoliticSummary[];
  }

  public async create(data: ICreatePoliticSummaryDTO): Promise<PoliticSummary> {
    return this.prismaRepository.politicSummary.create({
      data,
    }) as unknown as PoliticSummary;
  }

  public async update({
    id,
    updateData,
  }: IPropsUpdateData): Promise<PoliticSummary> {
    const politicSummary = await this.prismaRepository.politicSummary.update({
      where: {
        id: String(id),
      },
      data: updateData,
    });
    return politicSummary as unknown as PoliticSummary;
  }
}

export { PoliticsSummariesRepository };
