'use server'

import { api } from '@/_services/apiClient'
import { signIn, signOut } from '@/auth'
import { getRedirectTo } from '@/utils/getRedirectTo'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export type IFormDataProps = {
  email: string
  password: string
}

export async function doCredentialLogin(formData: IFormDataProps) {
  try {
    await signIn('credentials', {
      email: formData.email,
      password: formData.password,
      redirect: false,
      callbackUrl: '/',
    })

    const href = getRedirectTo()
    redirect((href !== '/' && href) || `http://localhost:3000/`)
  } catch (error) {
    throw error
  }
}

export async function doSocialLogin(formData: any) {
  const action = formData.get('action')
  await signIn(action, { redirectTo: '/' })
}

export async function doLogout() {
  const cookieStore = await cookies()

  cookieStore.delete('_next_auth.sho_oferta.ecommerce.token')
  cookieStore.delete('_next_auth.sho_oferta.ecommerce.refresh_token')
  cookieStore.delete('authjs.callback-url')
  cookieStore.delete('authjs.csrf-token')
  cookieStore.delete('next-auth.pkce.code_verifier')

  await signOut({ redirectTo: '/' })
}

type ICreateCookie = {
  token: string
  refreshToken: string
}

export async function createCookie({ token, refreshToken }: ICreateCookie) {
  const cookieStore = await cookies()

  cookieStore.set('_next_auth.sho_oferta.ecommerce.token', token, {
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    path: '/',
    sameSite: 'strict', // corrige valor inválido
    secure: true,
    httpOnly: false,
  })

  cookieStore.set('_next_auth.sho_oferta.ecommerce.refresh_token', refreshToken, {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'strict',
    secure: true,
    httpOnly: false,
  })

  api.defaults.headers.common.authorization = `Bearer ${token}`
}