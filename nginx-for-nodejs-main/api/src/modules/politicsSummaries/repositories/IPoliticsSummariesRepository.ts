import { ICreatePoliticSummaryDTO } from '@modules/politicsSummaries/dtos/ICreatePoliticSummaryDTO';
import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPropsUpdateData } from '@modules/__DTOS';

interface IPoliticsSummariesRepository {
  findByTitle(title: string): Promise<PoliticSummary | null>;
  allPoliticsSummaries(): Promise<PoliticSummary[] | null>;
  allPoliticsSummariesEcommerce(): Promise<PoliticSummary[] | null>;
  findById(id: string): Promise<PoliticSummary | null>;
  create(data: ICreatePoliticSummaryDTO): Promise<PoliticSummary>;
  update({ id, updateData }: IPropsUpdateData): Promise<PoliticSummary>;
}

export { IPoliticsSummariesRepository };
