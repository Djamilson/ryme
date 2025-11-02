import { AllActiveTitlesEcommerceController } from '@modules/titlesEcommerce/infra/http/controllers/AllActiveTitlesEcommerceController'
import { ListTitleEcommercePaginationController } from '@modules/titlesEcommerce/infra/http/controllers/ListTitleEcommercePaginationController'
import { TitlesEcommerceController } from '@modules/titlesEcommerce/infra/http/controllers/TitlesEcommerceController'
import { UpdateTitleEcommerceDataController } from '@modules/titlesEcommerce/infra/http/controllers/UpdateTitleEcommerceDataController'
import { UpdateTitleEcommercePublisherController } from '@modules/titlesEcommerce/infra/http/controllers/UpdateTitleEcommercePublisherController'
import { ensureAuthenticated } from '@modules/users/infra/http/middleware/ensureAuthenticanted'
import { celebrate, Joi, Segments } from 'celebrate'
import { Router } from 'express'
import { GetTitleEcommcerByTitleEcomerceIdController } from '../controllers/GetTitleEcommcerByTitleEcomerceIdController'
import { UpdateTitleEcommerceTitleCenterController } from '../controllers/UpdateTitleEcommerceTitleCenterController'
import { UpdateTitleEcommerceTitleEndController } from '../controllers/UpdateTitleEcommerceTitleEndController'
import { UpdateTitleEcommerceTitleNameController } from '../controllers/UpdateTitleEcommerceTitleNameController'
import { UpdateTitleEcommerceTitleStartController } from '../controllers/UpdateTitleEcommerceTitleStartController'

const titlesEcommerceRouter = Router()

const titlesEcommerceController = new TitlesEcommerceController()
const listTitleEcommercePaginationController =
  new ListTitleEcommercePaginationController()
const allActiveTitlesEcommerceController =
  new AllActiveTitlesEcommerceController()

const getTitleEcommcerByTitleEcomerceIdController =
  new GetTitleEcommcerByTitleEcomerceIdController()

const updateTitleEcommercePublisherController =
  new UpdateTitleEcommercePublisherController()

const updateTitleEcommerceTitleStartController =
  new UpdateTitleEcommerceTitleStartController()

const updateTitleEcommerceTitleCenterController =
  new UpdateTitleEcommerceTitleCenterController()

const updateTitleEcommerceTitleEndController =
  new UpdateTitleEcommerceTitleEndController()

const updateTitleEcommerceTitleNameController =
  new UpdateTitleEcommerceTitleNameController()

const updateTitleEcommerceDataController =
  new UpdateTitleEcommerceDataController()

titlesEcommerceRouter.get('/', allActiveTitlesEcommerceController.index)

titlesEcommerceRouter.use(ensureAuthenticated)

titlesEcommerceRouter.get(
  '/ecommerce/pagination/list',
  celebrate({
    [Segments.QUERY]: {
      page: Joi.string().required(),
      limit: Joi.string().required(),
      q: Joi.string().optional().allow(''),
    },
  }),
  listTitleEcommercePaginationController.index,
)

titlesEcommerceRouter.get(
  '/:titleEcommerceId',
  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
  }),
  getTitleEcommcerByTitleEcomerceIdController.show,
)

titlesEcommerceRouter.post(
  '/ecommerce',
  celebrate({
    [Segments.BODY]: {
      name: Joi.string().required(),
      title_start: Joi.string().required(),
      title_center: Joi.string().required(),
      title_end: Joi.string().required(),
    },
  }),
  titlesEcommerceController.create,
)

titlesEcommerceRouter.patch(
  '/ecommerce/:titleEcommerceId/publisher',

  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      publisher: Joi.boolean().required(),
    },
  }),
  updateTitleEcommercePublisherController.update,
)

titlesEcommerceRouter.patch(
  '/ecommerce/:titleEcommerceId/name',

  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      name: Joi.string().required(),
    },
  }),
  updateTitleEcommerceTitleNameController.update,
)

titlesEcommerceRouter.patch(
  '/ecommerce/:titleEcommerceId/title-start',

  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      title_start: Joi.string().required(),
    },
  }),
  updateTitleEcommerceTitleStartController.update,
)

titlesEcommerceRouter.patch(
  '/ecommerce/:titleEcommerceId/title-center',
  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      title_center: Joi.string().required(),
    },
  }),
  updateTitleEcommerceTitleCenterController.update,
)

titlesEcommerceRouter.patch(
  '/ecommerce/:titleEcommerceId/title-end',

  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      title_end: Joi.string().required(),
    },
  }),
  updateTitleEcommerceTitleEndController.update,
)

titlesEcommerceRouter.put(
  '/ecommerce/:titleEcommerceId/data',

  celebrate({
    [Segments.PARAMS]: {
      titleEcommerceId: Joi.string().required(),
    },
    [Segments.BODY]: {
      name: Joi.string().required(),
      title_start: Joi.string().required(),
      title_center: Joi.string().required(),
      title_end: Joi.string().required(),
    },
  }),
  updateTitleEcommerceDataController.update,
)

export { titlesEcommerceRouter }
