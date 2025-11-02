import { GetTitleEcommerceByTitleEcommerceIdService } from '@modules/titlesEcommerce/services/GetTitleEcommerceByTitleEcommerceIdService';
import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';


class GetTitleEcommcerByTitleEcomerceIdController {
  public async show(req: Request, res: Response): Promise<any> {
    try {
      const getTitleEcommerceByTitleEcommerceIdService = container.resolve(
        GetTitleEcommerceByTitleEcommerceIdService,
      );

      const titleEcommerceId = req.params.titleEcommerceId;

      const titleEcommerce = await getTitleEcommerceByTitleEcommerceIdService.execute( titleEcommerceId );

      return res.json(instanceToPlain(titleEcommerce));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetTitleEcommcerByTitleEcomerceIdController };

