import { ListTitleEcommercePaginationService } from '@modules/titlesEcommerce/services/ListTitleEcommercePaginationService'
import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

class ListTitleEcommercePaginationController {
  public async index(req: Request, res: Response): Promise<any> {
    const { page, limit, q } = req.query
    const pageSize = limit

    const query = `${q || ''}` // string de consulta

    const listTitleEcommercePaginationService = container.resolve(
      ListTitleEcommercePaginationService,
    )

    const listTitleEcommerce =
      await listTitleEcommercePaginationService.execute({
        page: Number(page),
        pageSize: Number(pageSize),
        query,
      })

    return res.json(instanceToPlain(listTitleEcommerce))
  }
}

export { ListTitleEcommercePaginationController }
