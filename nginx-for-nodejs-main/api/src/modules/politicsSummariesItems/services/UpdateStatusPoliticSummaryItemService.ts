import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository';
import AppError from '@shared/errors/AppError';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_item_id: string;
}

@injectable()
class UpdateStatusPoliticSummaryItemService {
  constructor(
    @inject('PoliticsSummariesItemsRepository')
    private politicsSummariesItemsRepository: IPoliticsSummariesItemsRepository,

  ) {}

  public async execute({
    politic_summary_item_id,
  }: IRequest): Promise<PoliticSummaryItem> {
    const politicSummaryItemExists =
      await this.politicsSummariesItemsRepository.findById(
        politic_summary_item_id,
      );

    if (!politicSummaryItemExists) {
      throw new AppError('PoliticSummaryItem not found');
    }

    const status = false;

    const updatePoliticSummary =
      await this.politicsSummariesItemsRepository.update({
        id: politic_summary_item_id,
        updateData: { status },
      });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return updatePoliticSummary;
  }
}

export { UpdateStatusPoliticSummaryItemService };
