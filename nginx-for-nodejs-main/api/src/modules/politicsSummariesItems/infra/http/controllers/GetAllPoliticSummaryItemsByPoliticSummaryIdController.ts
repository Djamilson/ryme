import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { GetAllPoliticSummaryItemByPoliticSummaryIdService } from '@modules/politicsSummariesItems/services/GetAllPoliticSummaryItemByPoliticSummaryIdService';

class GetAllPoliticSummaryItemsByPoliticSummaryIdController {
  public async index(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryId } = req.params;

      const getAllPoliticSummaryItemByPoliticSummaryIdService =
        container.resolve(GetAllPoliticSummaryItemByPoliticSummaryIdService);

      const politicsSummaries =
        await getAllPoliticSummaryItemByPoliticSummaryIdService.execute(
          politicSummaryId,
        );

      return res.json(politicsSummaries);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetAllPoliticSummaryItemsByPoliticSummaryIdController };
