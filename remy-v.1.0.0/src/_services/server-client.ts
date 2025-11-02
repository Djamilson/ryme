type IGetTokenByCookiesProps = {
  token?: string
  refresh_token?: string
}

export const getTokenByCookies = async (): Promise<IGetTokenByCookiesProps> => {
  if (typeof window === 'undefined') {
    // Importa cookies dinamicamente (Next 15 exige await)
    const { cookies } = await import('next/headers')

    // Usa await cookies() antes de acessar os valores
    const cookieStore = await cookies()

    const token = cookieStore.get('_next_auth.sho_oferta.ecommerce.token')?.value
    const refresh_token = cookieStore.get(
      '_next_auth.sho_oferta.ecommerce.refresh_token',
    )?.value

    return { token, refresh_token }
  } else {
    // Cliente (navegador)
    const { getCookie } = await import('cookies-next')

    const token = getCookie('_next_auth.sho_oferta.ecommerce.token')
    const refresh_token = getCookie('_next_auth.sho_oferta.ecommerce.refresh_token')

    return { token, refresh_token }
  }
}