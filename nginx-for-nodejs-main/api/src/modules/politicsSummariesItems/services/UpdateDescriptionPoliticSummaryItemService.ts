import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import AppError from '@shared/errors/AppError';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_item_id: string;
  description: string;
}

@injectable()
class UpdateDescriptionPoliticSummaryItemService {
  constructor(
    @inject('PoliticsSummariesItemsRepository')
    private politicsSummariesItemsRepository: IPoliticsSummariesItemsRepository,
  ) {}

  public async execute({
    politic_summary_item_id,
    description,
  }: IRequest): Promise<PoliticSummaryItem> {
    const politicSummaryExists =
      await this.politicsSummariesItemsRepository.findById(
        politic_summary_item_id,
      );

    if (!politicSummaryExists) {
      throw new AppError('PoliticSummary not found');
    }

    const updatePoliticSummaryItem =
      await this.politicsSummariesItemsRepository.update({
        id: politic_summary_item_id,
        updateData: { description },
      });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return updatePoliticSummaryItem;
  }
}

export { UpdateDescriptionPoliticSummaryItemService };
