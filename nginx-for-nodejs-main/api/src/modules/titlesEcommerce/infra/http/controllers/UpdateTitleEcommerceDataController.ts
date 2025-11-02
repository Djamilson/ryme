import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdateTitleEcommerceDataService } from '@modules/titlesEcommerce/services/UpdateTitleEcommerceDataService'

class UpdateTitleEcommerceDataController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { name, title_start, title_center, title_end } = req.body

      const updateTitleEcommerceDataService = container.resolve(
        UpdateTitleEcommerceDataService,
      )

      const titleEcommerce = await updateTitleEcommerceDataService.execute({
        id: titleEcommerceId,
        name,
        title_start,
        title_center,
        title_end,
      })

      return res.status(200).json(titleEcommerce)
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateTitleEcommerceDataController }
