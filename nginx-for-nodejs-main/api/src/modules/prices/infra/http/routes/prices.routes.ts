import { ensureAuthenticated } from '@modules/users/infra/http/middleware/ensureAuthenticanted'
import { celebrate, Joi, Segments } from 'celebrate'
import { Router } from 'express'

import PricesController from '@modules/prices/infra/http/controllers/PricesController'
import PricesListPaginationController from '@modules/prices/infra/http/controllers/PricesListPaginationController'
import UpdatePriceController from '../controllers/UpdatePriceController'
import UpdatePricePromotionController from '../controllers/UpdatePricePromotionController'

const pricesRouter = Router()

const pricesListPaginationController = new PricesListPaginationController()
const pricesController = new PricesController()
const updatePricePromotionController = new UpdatePricePromotionController()
const updatePromotionController = new UpdatePriceController()

pricesRouter.use(ensureAuthenticated)

pricesRouter.get('/', pricesController.index)

pricesRouter.get('/pagination', pricesListPaginationController.index)
pricesRouter.get(
  '/:priceId',
  celebrate({
    [Segments.PARAMS]: {
      priceId: Joi.string().required(),
    },
  }),
  pricesController.show,
)

pricesRouter.post(
  '/:aggregationProductId/new',
  celebrate({
    [Segments.PARAMS]: {
      aggregationProductId: Joi.string().required(),
    },
    [Segments.BODY]: {
      price: Joi.number().required(),
      price_promotion: Joi.number().required(),
    },
  }),
  pricesController.create,
)

pricesRouter.patch(
  '/:aggregationProductId/price',
  celebrate({
    [Segments.PARAMS]: {
      aggregationProductId: Joi.string().required(),
    },
    [Segments.BODY]: {
      price: Joi.number().required(),
      priceId: Joi.string().required(),
    },
  }),
  updatePromotionController.update,
)

pricesRouter.patch(
  '/:aggregationProductId/price-promotion',
  celebrate({
    [Segments.PARAMS]: {
      aggregationProductId: Joi.string().required(),
    },
    [Segments.BODY]: {
      price_promotion: Joi.number().required(),
      priceId: Joi.string().required(),
    },
  }),
  updatePricePromotionController.update,
)

pricesRouter.patch(
  '/:priceId',
  celebrate({
    [Segments.PARAMS]: {
      priceId: Joi.string().required(),
    },
  }),
  celebrate({
    [Segments.BODY]: {
      price: Joi.number().required(),
    },
  }),
  pricesController.update,
)

export default pricesRouter
