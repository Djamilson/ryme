import { AllActiveTitlesEcommerceService } from '@modules/titlesEcommerce/services/AllActiveTitlesEcommerceService';
import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

class AllActiveTitlesEcommerceController {
  public async index(req: Request, res: Response): Promise<any> {
    try {
      const allActiveTitlesEcommerceService = container.resolve(
        AllActiveTitlesEcommerceService,
      );

      const titlesEcommerce = await allActiveTitlesEcommerceService.execute();
      return res.json(instanceToPlain(titlesEcommerce));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { AllActiveTitlesEcommerceController };
