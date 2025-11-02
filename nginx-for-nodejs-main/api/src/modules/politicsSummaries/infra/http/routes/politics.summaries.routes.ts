import { celebrate, Joi, Segments } from 'celebrate';
import { Router } from 'express';

import { CreatePoliticsSummariesController } from '@modules/politicsSummaries/infra/http/controllers/CreatePoliticsSummariesController';
import { GetAllPoliticsSummariesController } from '@modules/politicsSummaries/infra/http/controllers/GetAllPoliticsSummariesController';
import { GetPoliticSummaryByPoliticSummaryIdController } from '@modules/politicsSummaries/infra/http/controllers/GetPoliticSummaryByPoliticSummaryIdController';
import { UpdateStatusPoliticsSummariesController } from '@modules/politicsSummaries/infra/http/controllers/UpdateStatusPoliticsSummariesController';
import { ensureAuthenticated } from '@modules/users/infra/http/middleware/ensureAuthenticanted';
import { GetAllPoliticsSummariesEcommerceController } from '../controllers/GetAllPoliticsSummariesEcommerceController';
import { UpdatePoliticsSummariesController } from '../controllers/UpdatePoliticsSummariesController';

const politicSummaryRouter = Router();
const createPoliticsSummariesController =
  new CreatePoliticsSummariesController();
const getAllPoliticsSummariesController =
  new GetAllPoliticsSummariesController();
const getPoliticSummaryByPoliticSummaryIdController =
  new GetPoliticSummaryByPoliticSummaryIdController();
const updateStatusPoliticsSummariesController =
  new UpdateStatusPoliticsSummariesController();
const updatePoliticsSummariesController =
  new UpdatePoliticsSummariesController();
const getAllPoliticsSummariesEcommerceController =
  new GetAllPoliticsSummariesEcommerceController();

politicSummaryRouter.get('/', getAllPoliticsSummariesController.index);
politicSummaryRouter.get(
  '/ecommerce',
  getAllPoliticsSummariesEcommerceController.index,
);

politicSummaryRouter.use(ensureAuthenticated);

politicSummaryRouter.get(
  '/:politicSummaryId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryId: Joi.string().required(),
    },
  }),
  getPoliticSummaryByPoliticSummaryIdController.show,
);

politicSummaryRouter.patch(
  '/edit/:politicSummaryId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryId: Joi.string().required(),
    },
    [Segments.BODY]: {
      title: Joi.string().required(),
      subTitle: Joi.string().required(),
    },
  }),
  updatePoliticsSummariesController.update,
);

politicSummaryRouter.patch(
  '/status/:politicSummaryId',
  celebrate({
    [Segments.PARAMS]: {
      politicSummaryId: Joi.string().required(),
    },
  }),
  updateStatusPoliticsSummariesController.update,
);

politicSummaryRouter.post(
  '/',
  celebrate({
    [Segments.BODY]: {
      title: Joi.string().required(),
      subTitle: Joi.string().required(),
    },
  }),
  createPoliticsSummariesController.create,
);

export default politicSummaryRouter;
