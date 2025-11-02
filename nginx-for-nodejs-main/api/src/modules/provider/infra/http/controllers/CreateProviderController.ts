import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { CreateProviderService } from '@modules/provider/services/CreateProviderService';

class CreateProviderController {
  public async create(req: Request, res: Response): Promise<any> {
    try {
      const { name, phone, email } = req.body;

      const createProviderService = container.resolve(CreateProviderService);

      const newProvider = await createProviderService.execute({
        name,
        phone,
        email,
      });
      return res.json(instanceToPlain(newProvider));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }

}

export { CreateProviderController };
