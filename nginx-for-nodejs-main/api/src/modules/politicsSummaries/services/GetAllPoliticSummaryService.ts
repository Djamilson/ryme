import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { inject, injectable } from 'tsyringe';

@injectable()
class GetAllPoliticSummaryService {
  constructor(
    @inject('PoliticsSummariesRepository')
    private politicsSummariesRepository: IPoliticsSummariesRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute(): Promise<any> {
    const cachekey = `allPoliticsSummaries`;

    let allPoliticsSummaries = await this.cacheProvider.recover<any>(cachekey);

    if (!allPoliticsSummaries) {
      const newPoliticsSummaries =
        await this.politicsSummariesRepository.allPoliticsSummaries();

      const politicsSummaries = instanceToPlain(
        plainToInstance(PoliticSummary, newPoliticsSummaries),
      );

      allPoliticsSummaries = politicsSummaries;

      await this.cacheProvider.save(cachekey, politicsSummaries);
    }

    return allPoliticsSummaries;
  }
}

export { GetAllPoliticSummaryService };
