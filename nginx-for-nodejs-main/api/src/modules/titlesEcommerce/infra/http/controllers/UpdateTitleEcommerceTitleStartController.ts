import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdateTitleEcommerceTitleStartService } from '@modules/titlesEcommerce/services/UpdateTitleEcommerceTitleStartService'

class UpdateTitleEcommerceTitleStartController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { title_start } = req.body

      const updateTitleEcommerceTitleStartService = container.resolve(
        UpdateTitleEcommerceTitleStartService,
      )

      const titleEcommerce =
        await updateTitleEcommerceTitleStartService.execute({
          id: titleEcommerceId,
          title_start,
        })

      return res.status(200).json(titleEcommerce)
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateTitleEcommerceTitleStartController }
