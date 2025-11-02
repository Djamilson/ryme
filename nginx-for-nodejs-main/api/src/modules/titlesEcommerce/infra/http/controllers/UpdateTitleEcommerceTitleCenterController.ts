import { UpdateTitleEcommerceTitleCenterService } from '@modules/titlesEcommerce/services/UpdateTitleEcommerceTitleCenterService'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

class UpdateTitleEcommerceTitleCenterController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { titleEcommerceId } = req.params
      const { title_center } = req.body

      const updateTitleEcommerceTitleCenterService = container.resolve(
        UpdateTitleEcommerceTitleCenterService,
      )

      const titleEcommerce =
        await updateTitleEcommerceTitleCenterService.execute({
          id: titleEcommerceId,
          title_center,
        })

      return res.status(200).json(titleEcommerce)
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateTitleEcommerceTitleCenterController }
