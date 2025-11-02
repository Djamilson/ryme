import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { UpdateAllDataProviderService } from '@modules/provider/services/UpdateAllDataProviderService';

class UpdateAllDataProviderController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { providerId } = req.params;
      const { name, phone, email } = req.body;

      const updateAllDataProviderService = container.resolve(
        UpdateAllDataProviderService,
      );

      const upDateProvider = await updateAllDataProviderService.execute({
        providerId,
        name,
        phone,
        email,
      });
      return res.json(instanceToPlain(upDateProvider));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }

  /*public async update(req: Request, res: Response): Promise<any> {
    try {
      const { stock_id } = req.params;
      const { stock } = req.body;

      const updateProvider = container.resolve(UpdateProviderService);

      const newProvider = await updateProvider.execute({
        stock_id,
        stock,
      });

      return res.json(instanceToPlain(newProvider));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }*/
}

export { UpdateAllDataProviderController };
