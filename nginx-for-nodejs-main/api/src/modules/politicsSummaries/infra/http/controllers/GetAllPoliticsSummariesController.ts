import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { GetAllPoliticSummaryService } from '@modules/politicsSummaries/services/GetAllPoliticSummaryService';

class GetAllPoliticsSummariesController {
  public async index(req: Request, res: Response): Promise<any> {
    try {
      console.log('estou aqui');
      const getAllPoliticSummaryService = container.resolve(
        GetAllPoliticSummaryService,
      );

      const politicsSummaries = await getAllPoliticSummaryService.execute();

      return res.json(politicsSummaries);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetAllPoliticsSummariesController };
