import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { UpdatePhoneProviderService } from '@modules/provider/services/UpdatePhoneProviderService'

class UpdatePhoneProviderController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { providerId } = req.params
      const { phone } = req.body

      const updatePhoneProviderService = container.resolve(
        UpdatePhoneProviderService,
      )

      const upDateProvider = await updatePhoneProviderService.execute({
        providerId,
        phone,
      })
      return res.json(instanceToPlain(upDateProvider))
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdatePhoneProviderController }
