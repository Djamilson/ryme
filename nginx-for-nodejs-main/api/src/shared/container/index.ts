//import { TransactionsMercadoPagoCardsRepository } from '@gateway-payment/mercadopago/infra/typeprisma/repositories/TransactionsMercadoPagoCardsRepository'
import AccountsRepository from '@modules/_auth/account/infra/typeprisma/repositories/AccountsRepository'
import { IAccountsRepository } from '@modules/_auth/account/repositories/IAccountsRepository'
import RegistersUsersRepository from '@modules/_auth/registerUser/infra/typeprisma/repositories/RegistersUsersRepository'
import { IRegistersUsersRepository } from '@modules/_auth/registerUser/repositories/IRegistersUsersRepository'
import SessionsOAuthRepository from '@modules/_auth/sessionOAuth/infra/typeprisma/repositories/SessionsOAuthRepository'
import { ISessionsOAuthRepository } from '@modules/_auth/sessionOAuth/repositories/ISessionsOAuthRepository'
import VerificationTokensRepository from '@modules/_auth/verificationToken/infra/typeprisma/repositories/VerificationTokensRepository'
import { IVerificationTokensRepository } from '@modules/_auth/verificationToken/repositories/IVerificationTokensRepository'
//import ReviewsAvaliationsRepository from '@modules/aggregationsProducts/_reviews/_reviewsAvaliantions/infra/typeprisma/repositories/ReviewsAvaliationsRepository'
//import { IReviewsAvaliationsRepository } from '@modules/aggregationsProducts/_reviews/_reviewsAvaliantions/repositories/IReviewsAvaliationsRepository'
//import ReviewsRepository from '@modules/aggregationsProducts/_reviews/infra/typeprisma/repositories/ReviewsRepository'
//import { IReviewsRepository } from '@modules/aggregationsProducts/_reviews/repositories/IReviewsRepository'
//import { PhotosRepository } from '@modules/aggregationsProducts/infra/typeprisma/repositories/PhotosRepository'
//import { IPhotosRepository } from '@modules/aggregationsProducts/repositories/IPhotosRepository'
import PageAccessesCounterRepository from '@modules/countsClicks/pageAccessesCounter/infra/typeprisma/repositories/PageAccessesCounterRepository'
import IPageAccessesCounterRepository from '@modules/countsClicks/pageAccessesCounter/repositories/IPageAccessesCounterRepository'
// import { MessagingAdapter } from '@modules/kafka/infra/typekafka/repositories/MessagingAdapter'
// import { IMessagingAdapter } from '@modules/kafka/repositories/IMessagingAdapter'
import PoliticsRepository from '@modules/politics/infra/typeprisma/repositories/PoliticsRepository'
import { IPoliticsRepository } from '@modules/politics/repositories/IPoliticsRepository'
import { PoliticsSummariesRepository } from '@modules/politicsSummaries/infra/typeprisma/repositories/PoliticsSummariesRepository'
import { IPoliticsSummariesRepository } from '@modules/politicsSummaries/repositories/IPoliticsSummariesRepository'
import { PoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/infra/typeprisma/repositories/PoliticsSummariesItemsRepository'
import { IPoliticsSummariesItemsRepository } from '@modules/politicsSummariesItems/repositories/IPoliticsSummariesItemsRepository'
import PricesRepository from '@modules/prices/infra/typeprisma/repositories/PricesRepository'
import IPricesRepository from '@modules/prices/repositories/IPricesRepository'
import { TitlesEcommerceRepository } from '@modules/titlesEcommerce/infra/typeprisma/repositories/TitlesEcommerceRepository'
import { ITitlesEcommerceRepository } from '@modules/titlesEcommerce/repositories/ITitlesEcommerceRepository'
import ForgotTokensRepository from '@modules/users/infra/typeprisma/repositories/ForgotTokensRepository'
import GroupsRepository from '@modules/users/infra/typeprisma/repositories/GroupsRepository'
import PersonsRepository from '@modules/users/infra/typeprisma/repositories/PersonsRepository'
import PhonesRepository from '@modules/users/infra/typeprisma/repositories/PhoneRepository'
import UsersCompaniesGroupsRepository from '@modules/users/infra/typeprisma/repositories/UsersCompaniesGroupsRepository'
import UsersRepository from '@modules/users/infra/typeprisma/repositories/UsersRepository'
import '@modules/users/providers'
import IForgotTokensRepository from '@modules/users/repositories/IForgotTokensRepository'
import IGroupsRepository from '@modules/users/repositories/IGroupsRepository'
import IPersonsRepository from '@modules/users/repositories/IPersonsRepository'
import IPhonesRepository from '@modules/users/repositories/IPhonesRepository'
import IUsersCompaniesGroupsRepository from '@modules/users/repositories/IUsersCompaniesGroupsRepository'
import IUsersRepository from '@modules/users/repositories/IUsersRepository'
import { container } from 'tsyringe'
import './providers'
import { IDateProvider } from './providers/DateProvider/IDateProvider'
import DayjsDateProvider from './providers/DateProvider/implementations/DayjsDateProvider'

container.registerSingleton<IUsersRepository>(
  'UsersRepository',
  UsersRepository,
)

container.registerSingleton<IPersonsRepository>(
  'PersonsRepository',
  PersonsRepository,
)

container.registerSingleton<IPhonesRepository>(
  'PhonesRepository',
  PhonesRepository,
)

container.registerSingleton<IUsersCompaniesGroupsRepository>(
  'UsersCompaniesGroupsRepository',
  UsersCompaniesGroupsRepository,
)

container.registerSingleton<IGroupsRepository>(
  'GroupsRepository',
  GroupsRepository,
)

container.registerSingleton<IForgotTokensRepository>(
  'ForgotTokensRepository',
  ForgotTokensRepository,
)

container.registerSingleton<IDateProvider>(
  'DayjsDateProvider',
  DayjsDateProvider,
)

/* container.registerSingleton<IMessagingAdapter>(
  'MessagingAdapter',
  MessagingAdapter,
) */


container.registerSingleton<IPricesRepository>(
  'PricesRepository',
  PricesRepository,
)

container.registerSingleton<IPoliticsRepository>(
  'PoliticsRepository',
  PoliticsRepository,
)



container.registerSingleton<IPageAccessesCounterRepository>(
  'PageAccessesCounterRepository',
  PageAccessesCounterRepository,
)

container.registerSingleton<IUsersRepository>(
  'UsersRepository',
  UsersRepository,
)

container.registerSingleton<IPersonsRepository>(
  'PersonsRepository',
  PersonsRepository,
)

container.registerSingleton<IPhonesRepository>(
  'PhonesRepository',
  PhonesRepository,
)

container.registerSingleton<IUsersCompaniesGroupsRepository>(
  'UsersCompaniesGroupsRepository',
  UsersCompaniesGroupsRepository,
)

container.registerSingleton<IGroupsRepository>(
  'GroupsRepository',
  GroupsRepository,
)

container.registerSingleton<IPoliticsSummariesRepository>(
  'PoliticsSummariesRepository',
  PoliticsSummariesRepository,
)

container.registerSingleton<IPoliticsSummariesItemsRepository>(
  'PoliticsSummariesItemsRepository',
  PoliticsSummariesItemsRepository,
)

container.registerSingleton<ITitlesEcommerceRepository>(
  'TitlesEcommerceRepository',
  TitlesEcommerceRepository,
)

container.registerSingleton<IAccountsRepository>(
  'AccountsRepository',
  AccountsRepository,
)

container.registerSingleton<ISessionsOAuthRepository>(
  'SessionsOAuthRepository',
  SessionsOAuthRepository,
)

container.registerSingleton<IRegistersUsersRepository>(
  'RegistersUsersRepository',
  RegistersUsersRepository,
)

container.registerSingleton<IVerificationTokensRepository>(
  'VerificationTokensRepository',
  VerificationTokensRepository,
)
