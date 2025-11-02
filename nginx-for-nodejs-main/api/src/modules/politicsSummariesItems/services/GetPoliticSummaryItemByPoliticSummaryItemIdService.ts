import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_item_id: string;
}

@injectable()
class GetPoliticSummaryItemByPoliticSummaryItemIdService {
  constructor(
    @inject('PoliticsSummariesItemsRepository')
    private politicsSummariesItemsRepository: IPoliticsSummariesItemsRepository,
  ) {}

  public async execute({ politic_summary_item_id }: IRequest): Promise<any> {
    const mePoliticSummaryItem =
      await this.politicsSummariesItemsRepository.findById(
        politic_summary_item_id,
      );

    const politicSummaryItem = instanceToPlain(
      plainToInstance(PoliticSummaryItem, mePoliticSummaryItem),
    );

    return politicSummaryItem;
  }
}

export { GetPoliticSummaryItemByPoliticSummaryItemIdService };
