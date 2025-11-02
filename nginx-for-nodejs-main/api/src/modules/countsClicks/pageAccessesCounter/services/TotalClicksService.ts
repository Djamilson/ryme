import AppError from '@shared/errors/AppError';
import { inject, injectable } from 'tsyringe';
import IPageAccessesCounterRepository from '../repositories/IPageAccessesCounterRepository';

@injectable()
class TotalClicksService {
  constructor(
    @inject('PageAccessesCounterRepository')
    private pageAccessesCounterRepository: IPageAccessesCounterRepository,
  ) {}

  public async execute(): Promise<number> {
    try {
      const t =
        await this.pageAccessesCounterRepository.findTotalPageAccessCounter();
      return t;
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode);
    }
  }
}

export { TotalClicksService };
