import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import AppError from '@shared/errors/AppError';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_id: string;
  title: string;
  sub_title: string;
}

@injectable()
class UpdatePoliticSummaryService {
  constructor(
    @inject('PoliticsSummariesRepository')
    private politicsSummariesRepository: IPoliticsSummariesRepository,
  ) {}

  public async execute({
    politic_summary_id,
    title,
    sub_title,
  }: IRequest): Promise<PoliticSummary> {
    const politicSummaryExists =
      await this.politicsSummariesRepository.findById(politic_summary_id);

    if (!politicSummaryExists) {
      throw new AppError('PoliticSummary not found');
    }

    const politicSummaryUpdatedTitle =
      await this.politicsSummariesRepository.findByTitle(title);

    if (
      politicSummaryUpdatedTitle &&
      politicSummaryUpdatedTitle.id !== politic_summary_id
    ) {
      throw new AppError('Title already in use.', 401);
    }

    const updatePoliticSummary = await this.politicsSummariesRepository.update({
      id: politic_summary_id,
      updateData: { title, sub_title },
    });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return updatePoliticSummary;
  }
}

export { UpdatePoliticSummaryService };
