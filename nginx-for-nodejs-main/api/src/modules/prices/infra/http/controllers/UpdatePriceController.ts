import UpdatePriceService from '@modules/prices/services/UpdatePriceService'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

export default class UpdatePriceController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { aggregationProductId } = req.params
      const { price, priceId } = req.body
      const user_id = req.user.id

      const updatePriceService = container.resolve(UpdatePriceService)
      const newPrice = await updatePriceService.execute({
        price_id: priceId,
        price,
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
