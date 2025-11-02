import UpdatePricePromotionService from '@modules/prices/services/UpdatePricePromotionService'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

export default class UpdatePricePromotionController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { aggregationProductId } = req.params
      const { price_promotion, priceId } = req.body
      const user_id = req.user.id

      const updatePricePromotionService = container.resolve(
        UpdatePricePromotionService,
      )
      const newPrice = await updatePricePromotionService.execute({
        price_id: priceId,
        price_promotion,
        aggregation_product_id: aggregationProductId,
        user_id,
      })

      return res.json(newPrice)
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}
