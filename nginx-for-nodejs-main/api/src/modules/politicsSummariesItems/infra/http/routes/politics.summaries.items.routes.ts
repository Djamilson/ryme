import { celebrate, Joi, Segments } from 'celebrate';
import { Router } from 'express';

import { CreatePoliticsSummariesItemsController } from '@modules/politicsSummariesItems/infra/http/controllers/CreatePoliticsSummariesItemsController';
import { ensureAuthenticated } from '@modules/users/infra/http/middleware/ensureAuthenticanted';
import { GetAllPoliticSummaryItemsByPoliticSummaryIdController } from '../controllers/GetAllPoliticSummaryItemsByPoliticSummaryIdController';
import { GetPoliticSummaryByPoliticSummaryItemIdController } from '../controllers/GetPoliticSummaryByPoliticSummaryItemIdController';
import { UpdateDescriptionPoliticsSummariesItemController } from '../controllers/UpdateDescriptionPoliticsSummariesItemController';
import { UpdateStatusPoliticsSummariesItemController } from '../controllers/UpdateStatusPoliticsSummariesItemController';

const politicSummaryItemRouter = Router();

const createPoliticsSummariesItemsController =
  new CreatePoliticsSummariesItemsController();

const getAllPoliticSummaryItemsByPoliticSummaryIdController =
  new GetAllPoliticSummaryItemsByPoliticSummaryIdController();

const getPoliticSummaryByPoliticSummaryItemIdController =
  new GetPoliticSummaryByPoliticSummaryItemIdController();

const updateDescriptionPoliticsSummariesItemController =
  new UpdateDescriptionPoliticsSummariesItemController();

const updateStatusPoliticsSummariesItemController =
  new UpdateStatusPoliticsSummariesItemController();

politicSummaryItemRouter.use(ensureAuthenticated);

politicSummaryItemRouter.get(
  '/',
  celebrate({
    [Segments.QUERY]: {
      politicSummaryId: Joi.string().required(),
    },
  }),
  getAllPoliticSummaryItemsByPoliticSummaryIdController.index,
);

politicSummaryItemRouter.get(
  '/:politicSummaryItemId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryItemId: Joi.string().required(),
    },
  }),
  getPoliticSummaryByPoliticSummaryItemIdController.show,
);

politicSummaryItemRouter.patch(
  '/description/:politicSummaryItemId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryItemId: Joi.string().required(),
    },
    [Segments.BODY]: {
      description: Joi.string().required(),
    },
  }),
  updateDescriptionPoliticsSummariesItemController.update,
);

politicSummaryItemRouter.patch(
  '/status/:politicSummaryItemId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryItemId: Joi.string().required(),
    },
  }),
  updateStatusPoliticsSummariesItemController.update,
);

politicSummaryItemRouter.post(
  '/',
  celebrate({
    [Segments.BODY]: {
      politicSummaryId: Joi.string().required(),
      description: Joi.string().required(),
    },
  }),
  createPoliticsSummariesItemsController.create,
);

export default politicSummaryItemRouter;
