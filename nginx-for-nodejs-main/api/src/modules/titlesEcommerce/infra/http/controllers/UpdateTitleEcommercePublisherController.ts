import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdateTitleEcommercePublisherService } from '@modules/titlesEcommerce/services/UpdateTitleEcommercePublisherService'

class UpdateTitleEcommercePublisherController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { publisher } = req.body

      const updateTitleEcommercePublisherService = container.resolve(
        UpdateTitleEcommercePublisherService,
      )

      const titleEcommerce = await updateTitleEcommercePublisherService.execute(
        {
          id: titleEcommerceId,
          publisher,
        },
      )

      return res.status(200).json(titleEcommerce)
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateTitleEcommercePublisherController }
