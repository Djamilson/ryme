import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { inject, injectable } from 'tsyringe';

@injectable()
class GetAllPoliticSummaryItemByPoliticSummaryIdService {
  constructor(
    @inject('PoliticsSummariesItemsRepository')
    private politicsSummariesItemsRepository: IPoliticsSummariesItemsRepository,
  ) {}

  public async execute(politic_summary_id: string): Promise<any> {
    const politicsSummariesItems =
      await this.politicsSummariesItemsRepository.allPoliticsSummariesItems(
        politic_summary_id,
      );

    const politicsSummaries = instanceToPlain(
      plainToInstance(PoliticSummaryItem, politicsSummariesItems),
    );

    return politicsSummaries;
  }
}

export { GetAllPoliticSummaryItemByPoliticSummaryIdService };
