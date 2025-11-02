import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { GetPoliticSummaryByPoliticSummaryIdService } from '@modules/politicsSummaries/services/GetPoliticSummaryByPoliticSummaryIdService';

class GetPoliticSummaryByPoliticSummaryIdController {
  public async show(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryId } = req.params;

      const getPoliticSummaryByPoliticSummaryIdService = container.resolve(
        GetPoliticSummaryByPoliticSummaryIdService,
      );

      const mePoliticSummary =
        await getPoliticSummaryByPoliticSummaryIdService.execute({
          politic_summary_id: politicSummaryId,
        });

      return res.json(instanceToPlain(mePoliticSummary));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { GetPoliticSummaryByPoliticSummaryIdController };
