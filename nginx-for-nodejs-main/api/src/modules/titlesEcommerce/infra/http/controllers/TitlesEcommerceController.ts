import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { CreateTitleEcommerceService } from '@modules/titlesEcommerce/services/CreateTitleEcommerceService'

class TitlesEcommerceController {
  public async create(req: Request, res: Response): Promise<any> {
    try {
      const user_id = req.user.id
      const { name, title_start, title_center, title_end } = req.body

      const createTitleEcommerce = container.resolve(
        CreateTitleEcommerceService,
      )

      const titleEcommerce = await createTitleEcommerce.execute({
        user_id_create: user_id,
        name,
        title_start,
        title_center,
        title_end,
      })
      return res.json(instanceToPlain(titleEcommerce))
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { TitlesEcommerceController }
