import { GetProviderByIdService } from '@modules/provider/services/GetProviderByIdService';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

class GetProviderByIdController {
  public async index(req: Request, res: Response): Promise<any> {
    try {
      const { providerId } = req.params;
      const getProviderByIdService = container.resolve(GetProviderByIdService);

      const provider = await getProviderByIdService.execute({ providerId });
      return res.json(provider);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetProviderByIdController };
