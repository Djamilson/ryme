import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { UpdateStatusPoliticSummaryService } from '@modules/politicsSummaries/services/UpdateStatusPoliticSummaryService';

class UpdateStatusPoliticsSummariesController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryId } = req.params;

      const updateSubTitlePoliticSummaryService = container.resolve(
        UpdateStatusPoliticSummaryService,
      );

      const politicSummary = await updateSubTitlePoliticSummaryService.execute({
        politic_summary_id: politicSummaryId,
      });

      return res.json(instanceToPlain(politicSummary));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { UpdateStatusPoliticsSummariesController };
