import { UpdateTitleEcommerceTitleEndService } from '@modules/titlesEcommerce/services/UpdateTitleEcommerceTitleEndService'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

class UpdateTitleEcommerceTitleEndController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { title_end } = req.body

      const updateTitleEcommerceTitleEndService = container.resolve(
        UpdateTitleEcommerceTitleEndService,
      )

      const titleEcommerce = await updateTitleEcommerceTitleEndService.execute({
        id: titleEcommerceId,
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

export { UpdateTitleEcommerceTitleEndController }
