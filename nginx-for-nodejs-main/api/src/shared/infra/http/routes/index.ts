import oauthAccountsRouter from '@modules/_auth/account/infra/http/routes/oauth.accounts.routes'
import oauthGooglesRouter from '@modules/_auth/googleOAuthToken/infra/http/routes/googles.oauth.routes'
import registerUserRouter from '@modules/_auth/registerUser/infra/http/routes/registers.users.collaboretors'
import oauthSessionsRouter from '@modules/_auth/sessionOAuth/infra/http/routes/oauth.sessions.routes'
// import { consumersUsersRouter } from '@modules/kafka/infra/http/router/consumers.users.routes'
import politicsRouter from '@modules/politics/infra/http/routes/politics.routes'
import politicSummaryRouter from '@modules/politicsSummaries/infra/http/routes/politics.summaries.routes'
import politicSummaryItemRouter from '@modules/politicsSummariesItems/infra/http/routes/politics.summaries.items.routes'
import pricesRouter from '@modules/prices/infra/http/routes/prices.routes'
import { providersRouter } from '@modules/provider/infra/http/routes/providers.routes'
import { refreshTokenRouter } from '@modules/refreshesTokens/infra/http/routes/refresh.token.routes'
import { sessionsRouter } from '@modules/sessions/infra/http/routes/sessions.routes'
import { titlesEcommerceRouter } from '@modules/titlesEcommerce/infra/http/routes/titles.ecommerce.routes'
import { collaboratorsRouter } from '@modules/users/infra/http/routes/collaborators.routes'
import { profileRouter } from '@modules/users/infra/http/routes/persons.routes'
import { phonesRouter } from '@modules/users/infra/http/routes/phones.routes'
import { usersRouter } from '@modules/users/infra/http/routes/users.routes'
import { Router } from 'express'

const routes = Router()

routes.use('/users', usersRouter)
// routes.use('/kafkas/users', kafkasUsersRouter);

routes.use('/sessions', sessionsRouter)
routes.use('/titles', titlesEcommerceRouter)

routes.use('/refresh', refreshTokenRouter)
routes.use('/users', usersRouter)
routes.use('/collaborators', collaboratorsRouter)
routes.use('/phones', phonesRouter)
// routes.use('/consumers', consumersUsersRouter)
routes.use('/persons', profileRouter)


routes.use('/prices', pricesRouter)
routes.use('/politics', politicsRouter)
routes.use('/summaries/politics', politicSummaryRouter)
routes.use('/summaries/politics/items', politicSummaryItemRouter)

// '/webhook(/pix)?'

routes.use('/providers', providersRouter)

// OAUTH
routes.use('/registers', registerUserRouter)
routes.use('/oauth/sessions', oauthSessionsRouter)
routes.use('/oauth/accounts', oauthAccountsRouter)
routes.use('/oauth/providers', oauthGooglesRouter)

export default routes
