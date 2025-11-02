import { UpdateDescriptionPoliticSummaryItemService } from '@modules/politicsSummariesItems/services/UpdateDescriptionPoliticSummaryItemService';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

class UpdateDescriptionPoliticsSummariesItemController {
  public async update(req: Request, res: Response): Promise<any> {
    try {
      const { politicSummaryItemId } = req.params;
      const { description } = req.body;

      const updateDescriptionPoliticSummaryItemService = container.resolve(
        UpdateDescriptionPoliticSummaryItemService,
      );

      const politicSummary =
        await updateDescriptionPoliticSummaryItemService.execute({
          politic_summary_item_id: politicSummaryItemId,
          description,
        });

      return res.json(politicSummary);
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode });
    }
  }
}

export { UpdateDescriptionPoliticsSummariesItemController };
