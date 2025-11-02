import AppError from '@shared/errors/AppError';
import { inject, injectable } from 'tsyringe';
import IPricesRepository from '../repositories/IPricesRepository';

interface IPrice {
  id: string;
  price: number;
  product_id: string;
}
@injectable()
class ListPricesService {
  constructor(
    @inject('PricesRepository')
    private pricesRepository: IPricesRepository,
  ) {}

  public async execute(): Promise<IPrice[] | undefined> {
    try{const prices = await this.pricesRepository.allPrices();

    const serealizable = prices?.map(item => {
      return {
        ...item,
        price: Number(item.price),
      };
    });

    return serealizable;
  } catch (error: any) {
      throw new AppError(error.message, error.statusCode);
    }
  }
}

export default ListPricesService;
