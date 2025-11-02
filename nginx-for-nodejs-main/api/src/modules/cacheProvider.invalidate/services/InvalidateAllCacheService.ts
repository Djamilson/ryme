import { InvalidateAllCacheProviderPaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateAllCacheProviderPaginationService'
import { InvalidateCacheAllPoliticsService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsService'
import { InvalidateCacheAllPoliticsSummariesService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllPoliticsSummariesService'
import { InvalidateCacheAllUsersByEmailColaboratorLoggedPrefixService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllUsersByEmailColaboratorLoggedPrefixService'
import { InvalidateCacheAllUsersByEmailDashboardLoggedPrefixService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllUsersByEmailDashboardLoggedPrefixService'
import { InvalidateCacheAllUsersByUserIdAndCompanyIdDashboardLoggedPrefixService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllUsersByUserIdAndCompanyIdDashboardLoggedPrefixService'
import { InvalidateCacheAllUsersByUserIdColaboratorLoggedPrefixService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllUsersByUserIdColaboratorLoggedPrefixService'
import { InvalidateCacheAllUsersReviewsByPrefixUserService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheAllUsersReviewsByPrefixUserService'
import ICacheProvider from '@shared/container/providers/CacheProvider/models/ICacheProvider'
import AppError from '@shared/errors/AppError'
import { container, inject, injectable } from 'tsyringe'
import { InvalidateCacheListTitleEcommercePaginationService } from '@modules/cacheProvider.invalidate/services/InvalidateCacheListTitleEcommercePaginationService'


@injectable()
class InvalidateAllCacheService {
  constructor(
    @inject('CacheProvider')
    private cacheProvider: ICacheProvider,
  ) {}

  async execute(): Promise<void> {
    try {
      const cachekeyReviews = `reviews`

      const invalidateCacheAllPoliticsSummariesService = container.resolve(
        InvalidateCacheAllPoliticsSummariesService,
      )


      /*const invalidateCacheListTitleEcommercePaginationService =
        container.resolve(InvalidateCacheListTitleEcommercePaginationService)
      const invalidateCacheAllBannerPrefixoService = container.resolve(
        InvalidateCacheAllBannerPrefixoService,
      )*/

      const invalidateAllCacheProviderPaginationService = container.resolve(
        InvalidateAllCacheProviderPaginationService,
      )

       const invalidateCacheListTitleEcommercePaginationService =
        container.resolve(InvalidateCacheListTitleEcommercePaginationService)


      const invalidateCacheAllPoliticsService = container.resolve(
        InvalidateCacheAllPoliticsService,
      )

      const invalidateCacheAllUsersByUserIdAndCompanyIdDashboardLoggedPrefixService =
        container.resolve(
          InvalidateCacheAllUsersByUserIdAndCompanyIdDashboardLoggedPrefixService,
        )

      const invalidateCacheAllUsersByUserIdColaboratorLoggedPrefixService =
        container.resolve(
          InvalidateCacheAllUsersByUserIdColaboratorLoggedPrefixService,
        )

      const invalidateCacheAllUsersByEmailDashboardLoggedPrefixService =
        container.resolve(
          InvalidateCacheAllUsersByEmailDashboardLoggedPrefixService,
        )

      const invalidateCacheAllUsersByEmailColaboratorLoggedPrefixService =
        container.resolve(
          InvalidateCacheAllUsersByEmailColaboratorLoggedPrefixService,
        )

      const invalidateCacheAllUsersReviewsByPrefixUserService =
        container.resolve(InvalidateCacheAllUsersReviewsByPrefixUserService)



      await Promise.all([
        invalidateCacheAllPoliticsService.execute(),
        invalidateCacheAllUsersReviewsByPrefixUserService.execute(),
        invalidateCacheAllUsersByEmailColaboratorLoggedPrefixService.execute(),
        invalidateCacheAllUsersByEmailDashboardLoggedPrefixService.execute(),
        invalidateCacheAllUsersByUserIdAndCompanyIdDashboardLoggedPrefixService.execute(),
        invalidateCacheAllUsersByUserIdColaboratorLoggedPrefixService.execute(),
        invalidateCacheAllPoliticsSummariesService.execute(),
        invalidateAllCacheProviderPaginationService.execute(),
        invalidateCacheListTitleEcommercePaginationService.execute()
      ])
    } catch (error: any) {
      throw new AppError(error.message, error.statusCode)
    }
  }
}

export { InvalidateAllCacheService }
