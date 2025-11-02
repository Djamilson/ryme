import { api } from '@/_services/apiClient'
import * as masks from '@/components/inputs/masks'
import type { NextAuthConfig, User } from 'next-auth'
import type { AdapterUser } from 'next-auth/adapters'
import { createCookie } from './actions'
import { credentialsProviderConfig } from './credentialsProviderConfig'
import { googleProviderConfig } from './googleProviderConfig'

type IUserRole = ['Administrador', 'Colaborador']

export const BASE_PATH = '/api/auth'

export const authConfig = {
  pages: {
    signIn: '/signin',
    signOut: '/signin',
    error: '/my-error',
  },
  events: {
    async linkAccount({ user }) {
      console.log('events linkAccount::', user)
      // Exemplo: atualizar usuário no banco após vincular conta externa
      // await db.user.update({
      //   where: { id: user.id },
      //   data: { emailVerified: new Date() },
      // })
    },
    async signOut() {
      // Exemplo: logout customizado
      // await doLogout()
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    updateAge: 24 * 60 * 60, // 24 horas
  },
  providers: [googleProviderConfig, credentialsProviderConfig],
  callbacks: {
    async signIn({ user, account }) {
      console.log('signIn callback:', { user, account })

      if (user?.id && account?.provider === 'google') {
        try {
          const email = (user as any)?.person?.email || user.email
          if (!email) return false

          const url = `oauth/providers/emails/${email}`
          const { data } = await api.post(url, {
            type: account.type,
            provider_account_id: account.providerAccountId,
          })

          const { access_token, refresh_token } = data.credentials || {}
          user.access_token = access_token
          user.refresh_token = refresh_token

          await createCookie({
            token: access_token || '',
            refreshToken: refresh_token || '',
          })

          return true
        } catch (error: any) {
          console.error('signIn (google) error:', error?.response?.data || error)
          if (error?.response?.data?.statusCode === 401) {
            return `/register/${encodeURIComponent(user.email!)}/${user?.name}`
          }
          return false
        }
      }

      if (user?.id && account?.provider === 'credentials') {
        try {
          console.log('signIn via credentials', user)
          const { id, refresh_token, access_token } = user as any
          const { providerAccountId, type, provider } = account

          const url = `/oauth/accounts/news`
          await api.post(url, {
            type,
            provider,
            provider_account_id: providerAccountId,
            user_id: id,
            refresh_token,
            access_token,
          })

          user.access_token = access_token
          user.refresh_token = refresh_token

          await createCookie({
            token: access_token || '',
            refreshToken: refresh_token || '',
          })

          return true
        } catch (error: any) {
          console.error('signIn (credentials) error:', error)
          throw new Error(error)
        }
      }

      return false
    },

    async redirect({ url, baseUrl }) {
      console.log('redirect callback:', { url, baseUrl })
      if (url.startsWith('/')) return `${baseUrl}${url}`
      if (new URL(url).origin === baseUrl) return url
      return `${baseUrl}/`
    },

    async jwt({ token, user, session, trigger, account }) {
      console.log('jwt callback:', { token, user, trigger, account })

      if (!token || !token.sub) throw new Error('JWT not found')

      // Quando trigger for update, mescla token e sessão
      if (trigger === 'update' && session) {
        return { ...token, user: session }
      }

      try {
        const userId = token.sub
        const { data } = await api.get(`registers/collaborators/ids/${userId}`)

        if (!data) return token

        token.roles = data.roles
        token.data = data

        return token
      } catch (error) {
        console.error('JWT fetch error:', error)
        return token // Retorna token parcial, evita quebrar o fluxo
      }
    },

    async session({ token, session }) {
      if (token?.sub && session.user && !session.user?.person) {
        try {
          const userId = token.sub
          const { data } = await api.get(`registers/collaborators/ids/${userId}`)
          session.user.id = userId
          session.user.person = data.person
        } catch (error) {
          console.error('session fetch error:', error)
        }
      }

      if (token?.accessToken) {
        session.access_token = String(token.accessToken)
      }

      if (token.roles && session.user) {
        session.user.roles = token.roles as IUserRole
      }

      if (token.data) {
        session.user = token.data as AdapterUser & User
      }

      return {
        ...session,
        user: {
          ...session.user,
          person: {
            ...session.user.person,
            cpfOrCnpjFormat:
              session.user.person?.cpf &&
              masks.cpfOrCnpjMask.maskDefault(session.user.person.cpf),
            birth_dateFormat:
              session.user.person?.birth_date &&
              masks.dateMask.maskDefault(session.user.person.birth_date),
          },
          avatar_url: token.picture,
        },
      }
    },
  },
  theme: {
    logo: '/images/logo.png',
  },
  secret: process.env.NEXTAUTH_SECRET,
  cookies: {
    pkceCodeVerifier: {
      name: 'next-auth.pkce.code_verifier',
      options: {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // ✅ corrige localhost
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
    sessionToken: {
      name: '_next_auth.sho_oferta.ecommerce.token',
      options: {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  debug: process.env.NEXT_PUBLIC_ENV !== 'production',
} satisfies NextAuthConfig
