import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { UpdateStatusPoliticSummaryItemService } from '@modules/politicsSummariesItems/services/UpdateStatusPoliticSummaryItemService';

class UpdateStatusPoliticsSummariesItemController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryItemId } = req.params;

      const updateStatusPoliticSummaryItemService = container.resolve(
        UpdateStatusPoliticSummaryItemService,
      );

      const politicSummary =
        await updateStatusPoliticSummaryItemService.execute({
          politic_summary_item_id: politicSummaryItemId,
        });

      return res.json(politicSummary);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { UpdateStatusPoliticsSummariesItemController };
