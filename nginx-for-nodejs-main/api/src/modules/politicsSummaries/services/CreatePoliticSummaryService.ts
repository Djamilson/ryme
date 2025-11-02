//import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider';

import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService';
import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import AppError from '@shared/errors/AppError';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  title: string;
  sub_title: string;
}

@injectable()
class CreatePoliticSummaryService {
  constructor(
    @inject('PoliticsSummariesRepository')
    private politicsSummariesRepository: IPoliticsSummariesRepository,
  ) {}

  async execute({
    title,
    sub_title,
  }: IRequest): Promise<PoliticSummary | undefined> {
    const politicSummaryExists =
      await this.politicsSummariesRepository.findByTitle(title);

    if (politicSummaryExists) {
      throw new AppError('PoliticSummary already used.', 401);
    }

    const politicSummary = await this.politicsSummariesRepository.create({
      title,
      sub_title,
    });

    const invalidateCacheAllPoliticsSummariesService = container.resolve(
      InvalidateCacheAllPoliticsSummariesService,
    );
    await invalidateCacheAllPoliticsSummariesService.execute();

    return politicSummary;
  }
}

export { CreatePoliticSummaryService };
