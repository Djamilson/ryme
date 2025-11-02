import { UpdateEmailProviderService } from '@modules/provider/services/UpdateEmailProviderService '
import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

class UpdateEmailProviderController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { providerId } = req.params
      const { email } = req.body

      const updateEmailProviderService = container.resolve(
        UpdateEmailProviderService,
      )

      const upDateProvider = await updateEmailProviderService.execute({
        providerId,
        email,
      })
      return res.json(instanceToPlain(upDateProvider))
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { UpdateEmailProviderController }
