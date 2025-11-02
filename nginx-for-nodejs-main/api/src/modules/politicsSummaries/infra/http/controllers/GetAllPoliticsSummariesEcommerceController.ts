import { GetAllPoliticSummaryEcommerceService } from '@modules/politicsSummaries/services/GetAllPoliticSummaryEcommerceService';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

class GetAllPoliticsSummariesEcommerceController {
  public async index(req: Request, res: Response): Promise<any> {
    try {
      console.log('estou aqui');
      const getAllPoliticSummaryEcommerceService = container.resolve(
        GetAllPoliticSummaryEcommerceService,
      );

      const politicsSummaries =
        await getAllPoliticSummaryEcommerceService.execute();

      return res.json(politicsSummaries);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetAllPoliticsSummariesEcommerceController };
