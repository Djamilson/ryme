import { Request, Response } from 'express'

class SessionsTestsController {

  public async create(req: Request, res: Response): Promise<any> {
    try {
      //const { email, password } = req.body

console.log("req.body", req.body)
      return res.json({
        user: "Djamison Alves da Costa",
        token: "my token",
      })
    } catch (error: any) {
      return res
        .status(400)
        .json({ message: error.message, statusCode: error.statusCode })
    }
  }
}

export { SessionsTestsController }
