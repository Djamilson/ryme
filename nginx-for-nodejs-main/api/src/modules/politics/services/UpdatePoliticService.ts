import { InvalidateCacheAllPoliticsService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsService';
import { Politic } from '@modules/politics/infra/typeprisma/entities/Politic';
import { IPoliticsRepository } from '@modules/politics/repositories/IPoliticsRepository';
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider';
import AppError from '@shared/errors/AppError';
import { calculateReadingTime } from '@shared/util/calculateReadingTime';
import { removeDoubleSpaces } from '@shared/util/removeDoubleSpaces';
import slugify from '@shared/util/slug';
import { container, inject, injectable } from 'tsyringe';

interface IRequest {
  politic_id: string;
  name: string;
  description: string;
}

@injectable()
class UpdatePoliticService {
  constructor(
    @inject('PoliticsRepository')
    private politicsRepository: IPoliticsRepository,

    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  public async execute({
    politic_id,
    name,
    description,
  }: IRequest): Promise<Politic> {
    try {
      const politicExists = await this.politicsRepository.findById(politic_id);

      if (!politicExists) {
        throw new AppError('Politic not found');
      }

      const wordsPerMinute = 200;
      const text = removeDoubleSpaces(description);

      const readingTime = calculateReadingTime({ text, wordsPerMinute });

      const cachekeyPolitic = `politic`;

      await this.cacheProvider.invalidatePrefix(cachekeyPolitic);

      const invalidateCacheAllPoliticsService = container.resolve(
        InvalidateCacheAllPoliticsService,
      );

      await invalidateCacheAllPoliticsService.execute();

      const updatePolitic = await this.politicsRepository.update({
        id: politic_id,
        updateData: {
          name,
          slug: slugify(name),
          description,
          reading_time: readingTime,
        },
      });

      return updatePolitic;
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode);
    }
  }
}

export { UpdatePoliticService };
