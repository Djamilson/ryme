import { AllProviderPaginationService } from '@modules/provider/services/AllProviderPaginationService';
import { Request, Response } from 'express';
import { container } from 'tsyringe';

class AllProviderPaginationController {
  public async index(req: Request, res: Response): Promise<any> {
    const { page, limit, q, publisher } = req.query;
    const pageSize = limit;

    const query = `${q || ''}`; // string de consulta

    const allProviderPaginationService = container.resolve(
      AllProviderPaginationService,
    );

    const providers = await allProviderPaginationService.execute({
      page: Number(page),
      pageSize: Number(pageSize),
      query,
    });

    return res.json(providers);
  }
}

export { AllProviderPaginationController };
