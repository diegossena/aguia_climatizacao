import React from 'react'
import { NextPage } from 'next'
import { AppProps } from 'next/app'
import GlobalStyle from 'styles/GlobalStyles'
import * as S from 'styles/app'
import * as I from 'components/Icons'
import Link from 'next/link'

declare global {
  interface Window { }
}

const App: NextPage<AppProps> = ({ Component, pageProps }) => {
  // effects
  React.useEffect(() => {
    function onscroll(event: Event) {
      console.log(event)
    }
    window.addEventListener('scroll', onscroll)
    return () => {
      window.removeEventListener('scroll', onscroll)
    }
  }, [])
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
        <S.HeaderNav>
          <Link href="/">
            <img width="596px" height="618px" src="/logo.jpg" />
          </Link>
        </S.HeaderNav>
      </S.Header>
      <Component {...pageProps} />
      <GlobalStyle />
    </>
  )
}
export default App
