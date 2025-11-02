import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { inject, injectable } from 'tsyringe';

interface IRequest {
  politic_summary_id: string;
}

@injectable()
class GetPoliticSummaryByPoliticSummaryIdService {
  constructor(
    @inject('PoliticsSummariesRepository')
    private politicsSummariesRepository: IPoliticsSummariesRepository,
  ) {}

  public async execute({ politic_summary_id }: IRequest): Promise<any> {
    const mePoliticSummary = await this.politicsSummariesRepository.findById(
      politic_summary_id,
    );

    const politicSummary = instanceToPlain(
      plainToInstance(PoliticSummary, mePoliticSummary),
    );

    return politicSummary;
  }
}

export { GetPoliticSummaryByPoliticSummaryIdService };
