import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToEl } from './smooth'

/** Rola até uma seção da home; se estiver em outra página, volta para a home primeiro. */
export function useSectionNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback((id: string) => {
    if (pathname === '/') scrollToEl(document.getElementById(id))
    else navigate('/', { state: { scrollTo: id } })
  }, [navigate, pathname])
}
