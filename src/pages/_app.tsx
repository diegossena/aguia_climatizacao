import React from 'react'
import { NextPage } from 'next'
import { AppProps } from 'next/app'
import GlobalStyle from 'styles/GlobalStyles'

declare global {
  interface Window { }
}

const App: NextPage<AppProps> = ({ Component, pageProps }) => {
  // render
  return (
    <>
      <Component {...pageProps} />
      <GlobalStyle />
    </>
  )
}
export default App
