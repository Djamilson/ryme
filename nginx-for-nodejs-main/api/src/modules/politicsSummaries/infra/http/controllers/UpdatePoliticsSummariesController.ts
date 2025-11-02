import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { UpdatePoliticSummaryService } from '@modules/politicsSummaries/services/UpdatePoliticSummaryService';

class UpdatePoliticsSummariesController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryId } = req.params;
      const { title, subTitle } = req.body;

      const updateTitlePoliticSummaryService = container.resolve(
        UpdatePoliticSummaryService,
      );

      const politicSummary = await updateTitlePoliticSummaryService.execute({
        politic_summary_id: politicSummaryId,
        title,
        sub_title: subTitle,
      });

      return res.json(instanceToPlain(politicSummary));
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { UpdatePoliticsSummariesController };
