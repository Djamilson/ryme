import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import AppError from '@shared/errors/AppError';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_id: string;
}

@injectable()
class UpdateStatusPoliticSummaryService {
  constructor(
    @inject('PoliticsSummariesRepository')
    private politicsSummariesRepository: IPoliticsSummariesRepository,
  ) {}

  public async execute({
    politic_summary_id,
  }: IRequest): Promise<PoliticSummary> {
    const politicSummaryExists =
      await this.politicsSummariesRepository.findById(politic_summary_id);

    if (!politicSummaryExists) {
      throw new AppError('PoliticSummary not found');
    }

    const updatePoliticSummary = await this.politicsSummariesRepository.update({
      id: politic_summary_id,
      updateData: { status: !politicSummaryExists.status },
    });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return updatePoliticSummary;
  }
}

export { UpdateStatusPoliticSummaryService };
