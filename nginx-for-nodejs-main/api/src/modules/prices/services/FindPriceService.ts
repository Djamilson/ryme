import { Price } from '@modules/prices/infra/typeprisma/entities/Price'
import IPricesRepository from '@modules/prices/repositories/IPricesRepository'
import AppError from '@shared/errors/AppError'
import { inject, injectable } from 'tsyringe'

interface IRequest {
  id: string
}

@injectable()
class FindPriceService {
  constructor(
    @inject('PricesRepository')
    private pricesRepository: IPricesRepository,
  ) {}

  public async execute({ id }: IRequest): Promise<Price | null> {
    try {
      const price = await this.pricesRepository.findById(id)

      return price
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export default FindPriceService
