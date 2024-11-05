import React from 'react'
import { NextPage } from 'next'
import { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import GlobalStyle from 'styles/GlobalStyles'
import * as S from 'styles/app'
import * as I from 'components/Icons'
import Link from 'next/link'
import Fade from 'components/Fade'
// types
declare global {
  interface Window { }
}
// component
const App: NextPage<AppProps> = ({ Component, pageProps }) => {
  const router = useRouter()
  const [showMenu, setShowMenu] = React.useState(false)
  const [ontop, setOnTop] = React.useState(true)
  // effects
  React.useEffect(() => {
    function onscroll() {
      setOnTop(window.scrollY ? false : true)
    }
    window.addEventListener('scroll', onscroll)
    return () => {
      window.removeEventListener('scroll', onscroll)
    }
  }, [])
  // memos
  const links = React.useMemo(() => [
    {
      name: 'Página Inicial',
      href: '/',
    },
    {
      name: 'Manutenção',
      href: '/manutencao',
    },
    {
      name: 'Limpeza de ar condicionado',
      href: '/limpeza-de-ar-condicionado',
    },
    {
      name: 'Instalação',
      href: '/instalacao',
    },
    {
      name: 'PMOC',
      href: '/pmoc',
    },
  ], [])
  // callbacks
  const menu_open = React.useCallback(() => setShowMenu(true), [])
  const menu_close = React.useCallback(() => setShowMenu(false), [])
  // render
  return (
    <>
      <S.Header>
        <S.HeaderTop>
          <Link href="tel:+557100000000">
            <I.FaPhone />
            (00) 9.0000-0000
          </Link>
          <Link href="mailto:mail@smtp.com.br">
            <I.IoMdMail />
            mail@smtp.com.br
          </Link>
          <span>
            <Link
              rel="nofollow"
              target="_blank"
              href="https://www.facebook.com/"
            >
              <I.FaFacebookF />
            </Link>
            <Link
              rel="nofollow"
              target="_blank"
              href="https://www.instagram.com/"
            >
              <I.FaInstagram />
            </Link>
          </span>
        </S.HeaderTop>
        <S.HeaderNav data-ontop={ontop}>
          <S.LogoLink href="/">
            <img width="596px" height="618px" src="/logo.jpg" />
          </S.LogoLink>
          <S.DesktopLinks>
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                aria-current={link.href === router.pathname}
              >
                {link.name}
              </Link>
            ))}
          </S.DesktopLinks>
          <S.MobileMenu data-variant="text" onClick={menu_open}>
            <I.IoMdMenu />
          </S.MobileMenu>
        </S.HeaderNav>
      </S.Header>
      <Component {...pageProps} />
      <Fade show={showMenu} close={menu_close}>
        <S.Modal data-drawer="right">
          <S.ModalHeader>
            <S.ModalTitle>Menu</S.ModalTitle>
            <S.ModalClose onClick={menu_close}>
              <I.IoClose />
            </S.ModalClose>
          </S.ModalHeader>
          <ul>
            {links.map((link, index) => (
              <li key={index}>
                <S.MobileLink
                  href={link.href}
                  aria-current={link.href === router.pathname}
                  onClick={menu_close}
                >
                  {link.name}
                </S.MobileLink>
              </li>
            ))}
          </ul>
        </S.Modal>
      </Fade>
      <GlobalStyle />
    </>
  )
}
export default App
