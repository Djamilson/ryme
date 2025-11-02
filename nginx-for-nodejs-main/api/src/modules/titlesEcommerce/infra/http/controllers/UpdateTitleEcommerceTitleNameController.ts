import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdateTitleEcommerceTitleNameService } from '@modules/titlesEcommerce/services/UpdateTitleEcommerceTitleNameService'

class UpdateTitleEcommerceTitleNameController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { name } = req.body

      const updateTitleEcommerceTitleNameService = container.resolve(
        UpdateTitleEcommerceTitleNameService,
      )

      const titleEcommerce = await updateTitleEcommerceTitleNameService.execute(
        {
          id: titleEcommerceId,
          name,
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

export { UpdateTitleEcommerceTitleNameController }
