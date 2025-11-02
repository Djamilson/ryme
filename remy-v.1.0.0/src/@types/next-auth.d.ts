// next-auth.d.ts
import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  export interface User {
    id: string
    uuid?: string
    name: string
    email: string
    username?: string
    avatar_url?: string | null
    person?: any // troque "any" por IPerson se você tiver essa interface
    roles?: string[]

    refresh_token?: string
    access_token?: string
  }

  export interface Session {
    user: User & DefaultSession['user']
    refresh_token?: string
    access_token?: string
    error?: 'RefreshAccessTokenError'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    sub?: string
    expires_at?: string
    refresh_token?: string
    access_token?: string
    error?: 'RefreshAccessTokenError'
    roles?: string[]
    data?: any
  }
}
