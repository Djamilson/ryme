
import { SessionsCollaboratorsController } from '@modules/sessions/infra/http/controllers/SessionsCollaboratorsController'
import { SessionsDashBoardController } from '@modules/sessions/infra/http/controllers/SessionsDashBoardController'
import { celebrate, Joi, Segments } from 'celebrate'
import { Router } from 'express'
import { SessionsTestsController } from '../controllers/SessionsTestsController'

const sessionsRouter = Router()

const sessionsDashBoardController = new SessionsDashBoardController()
const sessionsCollaboratorController = new SessionsCollaboratorsController()
const sessionsTestsController = new SessionsTestsController()

sessionsRouter.post(
  '/tests',
  celebrate({
    [Segments.BODY]: {
      email: Joi.string().email().required(),
      password: Joi.string().required(),
    },
  }),
  sessionsTestsController.create,
)

sessionsRouter.post(
  '/dashboard',
  celebrate({
    [Segments.BODY]: {
      email: Joi.string().email().required(),
      password: Joi.string().required(),
      company_id: Joi.string().required(),
    },
  }),
  sessionsDashBoardController.create,
)

sessionsRouter.post(
  '/collaborators',
  celebrate({
    [Segments.BODY]: {
      email: Joi.string().email().required(),
      password: Joi.string().required(),
    },
  }),
  sessionsCollaboratorController.create,
)

export { sessionsRouter }
