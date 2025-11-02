import NextAuth from 'next-auth'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { authConfig } from './auth/auth.config'
import {
  DEFAULT_LOGIN_REDIRECT,
  authRoutes,
  protectedRoutes,
  publicRoutes,
} from './auth/routes'

// Inicializa o auth com o config
const { auth } = NextAuth(authConfig)

// Define o matcher com exclusão correta de rotas do NextAuth e assets
export const config = {
  matcher: [
    '/((?!api/auth|api/webhook|_next/static|_next/image|images|favicon.ico|vercel.svg|logo192.png|logo512.png|manifest.json|next.svg|robots.txt).*)',
  ],
}

// ✅ middleware principal
export default auth(async (req) => {
  const { nextUrl } = req
  const pathname = nextUrl.pathname
  const isAuthenticated = !!req.auth
  const isAuthRoute = authRoutes.includes(pathname)

  // ✅ Cookies precisam ser awaited dentro de função assíncrona
  const cookieStore = await cookies()
  const myCookie = cookieStore.get('_next_auth.sho_oferta.ecommerce.token')
  console.log('myCookie eita:', myCookie?.value)

  // Verifica se rota é protegida
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  )

  // 🔓 Permite rotas públicas e rotas de detalhes de hotel
  if (publicRoutes.includes(pathname) || pathname.startsWith('/hotel-detail/')) {
    return NextResponse.next()
  }

  // 🔒 Se for rota protegida e usuário não autenticado → redireciona para login
  if (isProtectedRoute && !isAuthenticated) {
    const callbackUrl = encodeURIComponent(pathname)
    return NextResponse.redirect(new URL(`/signin?callbackUrl=${callbackUrl}`, nextUrl))
  }

  // 🚫 Se for rota de autenticação e já estiver logado → vai pro dashboard
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl))
  }

  // ✅ Caso contrário, segue normalmente
  return NextResponse.next()
})
