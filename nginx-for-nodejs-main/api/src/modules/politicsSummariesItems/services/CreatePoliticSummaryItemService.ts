//import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider';

import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_id: string;
  description: string;
}

@injectable()
class CreatePoliticSummaryItemService {
  constructor(
    @inject('PoliticsSummariesItemsRepository')
    private politicsSummariesItemsRepository: IPoliticsSummariesItemsRepository,
  ) {}

  async execute({
    politic_summary_id,
    description,
  }: IRequest): Promise<PoliticSummaryItem | undefined> {
    const politicSummary = await this.politicsSummariesItemsRepository.create({
      politic_summary_id,
      description,
    });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return politicSummary;
  }
}

export { CreatePoliticSummaryItemService };
