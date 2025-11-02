import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdateNameProviderService } from '@modules/provider/services/UpdateNameProviderService'

class UpdateNameProviderController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { providerId } = req.params
      const { name } = req.body

      const updateNameProviderService = container.resolve(
        UpdateNameProviderService,
      )

      const upDateProvider = await updateNameProviderService.execute({
        providerId,
        name,
      })
      return res.json(instanceToPlain(upDateProvider))
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateNameProviderController }
