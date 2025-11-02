import { instanceToPlain } from 'class-transformer'
import { Request, Response } from 'express'
import { container } from 'tsyringe'

import { Pagination } from '@modules/politics/services/Pagination'

export default class PaginationController {
  public async index(req: Request, res: Response): Promise<any> {
    const { page, limit, q, status } = req.query
    const pageSize = limit

    const query = `${q || ''}` // string de consulta

    const list = container.resolve(Pagination)

    const products = await list.execute({
      page: Number(page),
      pageSize: Number(pageSize),
      query,
    })

    return res.json(instanceToPlain(products))
  }
}
