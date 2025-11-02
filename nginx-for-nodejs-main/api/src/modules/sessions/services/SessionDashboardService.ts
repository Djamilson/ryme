import authConfig from '@config/auth'
import { IUserSerializableDTO } from '@modules/users/dtos/IUserSerealizableDTO'
import { Person } from '@modules/users/infra/typeprisma/entities/Person'
import { UserCompanyGroup } from '@modules/users/infra/typeprisma/entities/UserCompanyGroup'
import IHashProvider from '@modules/users/providers/HashProvider/models/IHashProvider'
import IUsersRepository from '@modules/users/repositories/IUsersRepository'
import AppError from '@shared/errors/AppError'
import { plainToInstance } from 'class-transformer'
import { sign } from 'jsonwebtoken'
import { inject, injectable } from 'tsyringe'

interface IRequest {
  email: string
  password: string
  company_id: string
}
interface IResponse {
  user: IUserSerializableDTO
  token: string
  refreshToken?: string
}

@injectable()
class SessionDashboardService {
  constructor(
    @inject('UsersRepository')
    private usersRepository: IUsersRepository,

    @inject('HashProvider')
    private hashProvider: IHashProvider,
  ) {}

  public async execute({
    email,
    password,
    company_id,
  }: IRequest): Promise<IResponse> {
    const userExists = await this.usersRepository.findByEmail(email)

    if (!userExists) {
      throw new AppError('Incorrect email/password combination.', 401)
    }

    const passwordMatched = await this.hashProvider.compareHash(
      password,
      userExists.password,
    )

    if (!passwordMatched) {
      throw new AppError('Incorrect email/password combination.', 402)
    }

    let roles: string[]

    const meRoles = userExists?.users_companies_groups.filter(
      (userCompany: UserCompanyGroup) => userCompany.company_id === company_id,
    )

    // eslint-disable-next-line prefer-const
    roles =
      meRoles && meRoles.length > 0
        ? meRoles?.map((item: any) => {
            return item.group.description
          })
        : []

    const {
      secretToken,
      secretRefreshToken,
      expiresInToken,
      expiresInRefreshToken,
      expiresRefreshTokenDays,
    } = authConfig.jwt

    const token = sign({ roles }, secretToken, {
      subject: userExists.id,
      expiresIn: expiresInToken,
    })
    console.log('passou 03')

    const refresh_token = sign({ email }, secretRefreshToken, {
      subject: userExists.id,
      expiresIn: expiresInRefreshToken,
    })

    console.log('passou 04')

    const user = {
      id: userExists.id,
      is_verified: userExists.is_verified,
      roles,
      firstName: userExists.person.name.split(' ')[0],
      person: plainToInstance(Person, userExists.person),
    }

    return {
      user,
      token,
      refreshToken: refresh_token,
    }
  }
}

export { SessionDashboardService }
