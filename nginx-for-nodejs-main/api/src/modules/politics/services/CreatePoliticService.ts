//import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider';

import { InvalidateCacheAllPoliticsService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsService';
import { Politic } from '@modules/politics/infra/typeprisma/entities/Politic';
import { IPoliticsRepository } from '@modules/politics/repositories/IPoliticsRepository';
import AppError from '@shared/errors/AppError';
import { calculateReadingTime } from '@shared/util/calculateReadingTime';
import { removeDoubleSpaces } from '@shared/util/removeDoubleSpaces';
import slugify from '@shared/util/slug';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  name: string;
  description: string;
}

@injectable()
class CreatePoliticService {
  constructor(
    @inject('PoliticsRepository')
    private politicsRepository: IPoliticsRepository,
  ) {}

  async execute({ name, description }: IRequest): Promise<Politic | undefined> {
    try {
      const politicExists = await this.politicsRepository.findByName(name);

      if (politicExists) {
        throw new AppError('Politic already used.', 401);
      }

      const wordsPerMinute = 200;
      const text = removeDoubleSpaces(description);

      const readingTime = calculateReadingTime({ text, wordsPerMinute });

      const newPolitic = await this.politicsRepository.create({
        name,
        description,
        slug: slugify(name),
        reading_time: readingTime,
      });

      const invalidateCacheAllPoliticsService = container.resolve(
        InvalidateCacheAllPoliticsService,
      );

      await invalidateCacheAllPoliticsService.execute();

      return newPolitic;
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode);
    }
  }
}

  export { CreatePoliticService };

