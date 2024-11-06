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
// consts
const links = [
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
]
const contact_mail = {
  href: 'mailto:refrigeracaocuritiba2004@gmail.com',
  content: 'refrigeracaocuritiba2004@gmail.com'
}
const contact_phone = {
  href: 'tel:+554132587414',
  content: '+55 (71) 3258-7414',
}
const contact_whatsapp = {
  href: 'https://wa.me/5541991777789',
  content: '+55 (41) 9.9177-7789',
}
const contact_address = {
  href: 'https://maps.app.goo.gl/JVwxjffYxpZGuQqh7',
  content: 'Rua Francisco Castellano, 120 - Jardim das Americas - Curitiba - PR'
}
const contact_instagram = {
  href: 'https://www.instagram.com/',
  content: 'Instagram',
}
const contact_facebook = {
  href: 'https://www.facebook.com/',
  content: 'Facebook',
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
  // callbacks
  const menu_open = React.useCallback(() => setShowMenu(true), [])
  const menu_close = React.useCallback(() => setShowMenu(false), [])
  // render
  return (
    <>
      <S.Header>
        <S.HeaderTop>
          <Link href={contact_phone.href}>
            <I.FaPhone />
            {contact_phone.content}
          </Link>
          <Link href={contact_mail.href}>
            <I.IoMdMail />
            {contact_mail.content}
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
      <S.Footer>
        <S.FooterContact>
          <ul>
            <li>
              <Link href={contact_phone.href} rel="nofollow" target="_blank">
                <I.FaPhone /> {contact_phone.content}
              </Link>
            </li>
            <li>
              <Link href={contact_address.href} rel="nofollow" target="_blank">
                <I.FaLocationArrow /> {contact_address.content}
              </Link>
            </li>
            <li>
              <Link href={contact_mail.href} rel="nofollow" target="_blank">
                <I.IoMdMail /> {contact_mail.content}
              </Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link href={contact_whatsapp.href} rel="nofollow" target="_blank">
                <I.FaWhatsapp /> {contact_whatsapp.content}
              </Link>
            </li>
            <li>
              <Link href={contact_instagram.href} rel="nofollow" target="_blank">
                <I.FaInstagram /> {contact_instagram.content}
              </Link>
            </li>
            <li>
              <Link href={contact_facebook.href} rel="nofollow" target="_blank">
                <I.FaFacebookF /> {contact_facebook.content}
              </Link>
            </li>
          </ul>
        </S.FooterContact>
        <S.Copyright>Copyright © 2024 AGUIA CLIMATIZACAO LTDA.</S.Copyright>
      </S.Footer>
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
