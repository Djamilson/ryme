import { instanceToPlain } from 'class-transformer';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { CreatePoliticSummaryService } from '@modules/politicsSummaries/services/CreatePoliticSummaryService';

class CreatePoliticsSummariesController {
  public async create(req: Request, res: Response): Promise<any> {
    try {
      const { title, subTitle } = req.body;

      const createPoliticSummaryService = container.resolve(
        CreatePoliticSummaryService,
      );

      const politicSummary = await createPoliticSummaryService.execute({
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

export { CreatePoliticsSummariesController };
