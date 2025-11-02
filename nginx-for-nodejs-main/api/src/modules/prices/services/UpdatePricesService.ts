import { inject, injectable } from 'tsyringe'
import AppError from '@shared/errors/AppError'

import { Price } from '../infra/typeprisma/entities/Price'
import IPricesRepository from '../repositories/IPricesRepository'

interface IRequest {
  price_id: string
  price: number
}

@injectable()
class UpdatePricesService {
  constructor(
    @inject('PricesRepository')
    private pricesRepository: IPricesRepository,
  ) {}

  public async execute({ price_id, price }: IRequest): Promise<Price> {
    try {
      const newPrice = await this.pricesRepository.findById(price_id)

      if (!newPrice) {
        throw new AppError(' Not exist price.', 401)
      }

      const updatePrice = await this.pricesRepository.update({
        id: price_id,
        updateData: {
          price,
        },
      })

      return updatePrice
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export default UpdatePricesService
