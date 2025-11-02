import { ICreatePoliticSummaryItemDTO } from '@modules/politicsSummariesItems/dtos/ICreatePoliticSummaryItemDTO';
import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPropsUpdateData } from '@modules/__DTOS';

interface IPoliticsSummariesItemsRepository {
  allPoliticsSummariesItems(politic_summary_id: string): Promise<PoliticSummaryItem[]>;
  findById(id: string): Promise<PoliticSummaryItem | null>;
  create(data: ICreatePoliticSummaryItemDTO): Promise<PoliticSummaryItem>;
  update({ id, updateData }: IPropsUpdateData): Promise<PoliticSummaryItem>;
}

export { IPoliticsSummariesItemsRepository };
