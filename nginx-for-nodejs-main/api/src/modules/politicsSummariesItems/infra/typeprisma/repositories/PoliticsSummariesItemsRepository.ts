import { ICreatePoliticSummaryItemDTO } from '@modules/politicsSummariesItems/dtos/ICreatePoliticSummaryItemDTO';
import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import { IPropsUpdateData } from '@modules/__DTOS';
import { postgres } from '@shared/infra/prisma/lib/prismaClient';

class PoliticsSummariesItemsRepository
  implements IPoliticsSummariesItemsRepository
{
  private prismaRepository = postgres;

  constructor() {
    this.prismaRepository;
  }

  public async findById(id: string): Promise<PoliticSummaryItem | null> {
    const politicSummaryItem =
      await this.prismaRepository.politicSummaryItem.findUnique({
        where: { id },
      });
    return politicSummaryItem as unknown as PoliticSummaryItem;
  }

  public async allPoliticsSummariesItems(
    politic_summary_id: string,
  ): Promise<PoliticSummaryItem[]> {
    const mePoliticsSummariesItems =
      await this.prismaRepository.politicSummaryItem.findMany({
        where: {
          politic_summary_id,
        },
        select: {
          id: true,
          description: true,
          status: true,
          politic_summary_id: true,
        },
      });

    return mePoliticsSummariesItems as unknown as PoliticSummaryItem[];
  }

  public async create(
    data: ICreatePoliticSummaryItemDTO,
  ): Promise<PoliticSummaryItem> {
    return this.prismaRepository.politicSummaryItem.create({
      data,
    }) as unknown as PoliticSummaryItem;
  }

  public async update({
    id,
    updateData,
  }: IPropsUpdateData): Promise<PoliticSummaryItem> {
    const politicSummaryItem =
      await this.prismaRepository.politicSummaryItem.update({
        where: {
          id: String(id),
        },
        data: updateData,
      });
    return politicSummaryItem as unknown as PoliticSummaryItem;
  }
}

export { PoliticsSummariesItemsRepository };
