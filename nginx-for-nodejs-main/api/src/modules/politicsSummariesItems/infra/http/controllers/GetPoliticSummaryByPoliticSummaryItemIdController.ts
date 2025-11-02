import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { GetPoliticSummaryItemByPoliticSummaryItemIdService } from '@modules/politicsSummariesItems/services/GetPoliticSummaryItemByPoliticSummaryItemIdService';

class GetPoliticSummaryByPoliticSummaryItemIdController {
  public async show(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryItemId } = req.params;

      const getPoliticSummaryItemByPoliticSummaryItemIdService =
        container.resolve(GetPoliticSummaryItemByPoliticSummaryItemIdService);

      const mePoliticSummaryItem =
        await getPoliticSummaryItemByPoliticSummaryItemIdService.execute({
          politic_summary_item_id: politicSummaryItemId,
        });

      return res.json(instanceToPlain(mePoliticSummaryItem));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetPoliticSummaryByPoliticSummaryItemIdController };
