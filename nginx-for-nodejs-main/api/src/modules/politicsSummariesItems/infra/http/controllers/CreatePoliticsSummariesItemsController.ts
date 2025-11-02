import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { CreatePoliticSummaryItemService } from '@modules/politicsSummariesItems/services/CreatePoliticSummaryItemService';

class CreatePoliticsSummariesItemsController {
  public async create(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryId, description } = req.body;

      const createPoliticSummaryItemService = container.resolve(
        CreatePoliticSummaryItemService,
      );

      const politicSummaryItem = await createPoliticSummaryItemService.execute({
        politic_summary_id: politicSummaryId,
        description,
      });

      return res.json(politicSummaryItem);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { CreatePoliticsSummariesItemsController };
