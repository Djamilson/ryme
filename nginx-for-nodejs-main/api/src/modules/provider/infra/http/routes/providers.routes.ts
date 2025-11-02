import { AllProviderPaginationController } from '@modules/provider/infra/http/controllers/AllProviderPaginationController'
import { CreateProviderController } from '@modules/provider/infra/http/controllers/CreateProviderController'
import { GetProviderByIdController } from '@modules/provider/infra/http/controllers/GetProviderByIdController'
import { UpdateAllDataProviderController } from '@modules/provider/infra/http/controllers/UpdateAllDataProviderController'
import { ensureAuthenticated } from '@modules/users/infra/http/middleware/ensureAuthenticanted'
import { celebrate, Joi, Segments } from 'celebrate'
import { Router } from 'express'
import { UpdateEmailProviderController } from '../controllers/UpdateEmailProviderController'
import { UpdateNameProviderController } from '../controllers/UpdateNameProviderController'
import { UpdatePhoneProviderController } from '../controllers/UpdatePhoneProviderController'

const providersRouter = Router()

const createProviderController = new CreateProviderController()
const getProviderByIdController = new GetProviderByIdController()
const allProviderPaginationController = new AllProviderPaginationController()
const updateAllDataProviderController = new UpdateAllDataProviderController()
const updateNameProviderController = new UpdateNameProviderController()
const updateEmailProviderController = new UpdateEmailProviderController()
const updatePhoneProviderController = new UpdatePhoneProviderController()
// not logged

// logged
providersRouter.use(ensureAuthenticated)

providersRouter.get(
  '/:providerId',
  celebrate({
    [Segments.PARAMS]: {
      providerId: Joi.string().required(),
    },
  }),
  getProviderByIdController.index,
)

providersRouter.post(
  '/',
  celebrate({
    [Segments.BODY]: {
      name: Joi.string().required(),
      phone: Joi.string().optional().allow(''),
      email: Joi.string().optional().allow(''),
    },
  }),
  createProviderController.create,
)

providersRouter.put(
  '/:providerId',
  celebrate({
    [Segments.PARAMS]: {
      providerId: Joi.string().required(),
    },
    [Segments.BODY]: {
      name: Joi.string().required(),
      phone: Joi.string().required(),
      email: Joi.string().required(),
    },
  }),
  updateAllDataProviderController.update,
)

providersRouter.patch(
  '/:providerId/name',
  celebrate({
    [Segments.PARAMS]: {
      providerId: Joi.string().required(),
    },
    [Segments.BODY]: {
      name: Joi.string().required(),
    },
  }),
  updateNameProviderController.update,
)

providersRouter.patch(
  '/:providerId/phone',
  celebrate({
    [Segments.PARAMS]: {
      providerId: Joi.string().required(),
    },
    [Segments.BODY]: {
      phone: Joi.string().required(),
    },
  }),
  updatePhoneProviderController.update,
)
providersRouter.patch(
  '/:providerId/email',
  celebrate({
    [Segments.PARAMS]: {
      providerId: Joi.string().required(),
    },
    [Segments.BODY]: {
      email: Joi.string().required(),
    },
  }),
  updateEmailProviderController.update,
)

providersRouter.get(
  '/pagination/providers',
  celebrate({
    [Segments.QUERY]: {
      page: Joi.string().required(),
      limit: Joi.string().required(),
      q: Joi.string().optional().allow(''),
    },
  }),
  allProviderPaginationController.index,
)

export { providersRouter }
