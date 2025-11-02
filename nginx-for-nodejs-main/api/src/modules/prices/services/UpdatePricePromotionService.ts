import { IAggregationsProductsRepository } from '@modules/aggregationsProducts/repositories/IAggregationsProductsRepository'
import { GetUserByUserIdService } from '@modules/users/services/GetUserByUserIdService'
import AppError from '@shared/errors/AppError'
import { container, inject, injectable } from 'tsyringe'
import { Price } from '../infra/typeprisma/entities/Price'
import IPricesRepository from '../repositories/IPricesRepository'

interface IResponse {
  price_id: string
  price_promotion: number
  aggregation_product_id: string
  user_id: string
}

@injectable()
class UpdatePricePromotionService {
  constructor(
    @inject('PricesRepository')
    private pricesRepository: IPricesRepository,

    @inject('AggregationsProductsRepository')
    private aggregationsProductsRepository: IAggregationsProductsRepository,
  ) {}

  public async execute({
    price_promotion,
    price_id,
    aggregation_product_id,
    user_id,
  }: IResponse): Promise<Price> {
    try {
      const getUserByUserIdService = container.resolve(GetUserByUserIdService)

      const [
        checkAggregationsProductsRepositoryExists,
        checkUserExists,
        existsPrice,
      ] = await Promise.all([
        this.aggregationsProductsRepository.isDetails(aggregation_product_id),
        getUserByUserIdService.execute({
          user_id,
        }),
        this.pricesRepository.findById(price_id),
      ])

      if (!existsPrice) {
        throw new AppError(' Not exist price.', 401)
      }

      if (!checkAggregationsProductsRepositoryExists) {
        throw new AppError('AggregationProduct not exist .', 401)
      }

      if (!checkUserExists) {
        throw new AppError('User not exist.', 401)
      }

      const newPrice = await this.pricesRepository.create({
        price: existsPrice.price,
        aggregation_product_id,
        user_id: checkUserExists.id,
        price_promotion,
      })

      await this.aggregationsProductsRepository.update({
        id: aggregation_product_id,
        updateData: { price_id: newPrice.id },
      })

      return newPrice
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export default UpdatePricePromotionService
