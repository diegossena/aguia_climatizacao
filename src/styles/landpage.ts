import styled from 'styled-components'
import * as S from '.'
export * from '.'

export const Hr = styled.hr`
  background-color: #1a2451;
  height: 35.8px;
`

export const Section0 = styled.div`
  display: flex;
  flex-direction: column;
  @media (min-width: ${S.desktop_size}) {
    flex-direction: row;
    min-height: calc(100vh - 138.8px - 35.8px);
  }
`
export const Section0Left = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  padding: 10vw 6vw;
  background-image:
    radial-gradient(circle at top left, rgba(40, 40, 40, 0.79) 0%, rgba(40, 40, 40, 0.86) 100%),
    url(/section-0-banner.jpg);
  background-size: 100% 100%;
  aspect-ratio: auto 1920 / 916;
  background-repeat: no-repeat;
  color: #fff;

  h1 {
    font-weight: 700;
    font-size: 44px;
    margin-bottom: 30px;
  }
  h2 {
    font-size: 26px;
    font-weight: 600;
    margin-bottom: 10px
  }
  p {
    font-size: 18px;
    line-height: 1.6em;
  }
  @media (min-width: ${S.desktop_size}) {
    h1 {
      font-size: 64px;
    }
    h2 {
      font-size: 26px;
    }
    p {
      font-size: 22px;
    }
  }
`
export const Section0Right = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  background-color: #cfb53c;
  color: #fff;
  padding: 80px 40px;
  h2 {
    font-size: 32px;
    margin-bottom: 2rem;
  }
  img {
    height: 64px;
    width: 64px;
  }
`
export const Section0RightItem = styled.div`
  display: flex;
  margin-bottom: 1.5rem;
  &:last-child {
    margin: 0;
  }
`
export const Section0RightItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding-left: 15px;
`

export const Section1 = styled.section`
  display: flex;
  flex-direction: column;
  background-color: #cacaca;
  @media (min-width: ${S.desktop_size}) {
    align-items: center;
    flex-direction: row;
  }
`
export const Section1Left = styled.div`
  height: 60vh;
  text-align: center;
  img {
    background-size: contain;
  }
  @media (min-width: ${S.desktop_size}) {
    height: 100%;
    width: 33.3333%;
  }
`
export const Section1Right = styled.div`
  flex: 1;
  background-color: #f7f7f7;
  padding: 6rem;
  h1 {
    font-size: 42px;
    margin-bottom: 3rem;
    color: #1a2451;
  }
  h2 {
    padding-bottom: 1rem;
  }
  p {
    line-height: 1.8em;
    margin-bottom: 1rem;
  }
  p:last-child {
    margin-bottom: 0;
  }
  h2, p {
    font-size: 15px;
  }
`
export const Section1RightColumns = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  @media (min-width: ${S.desktop_size}) {
    flex-direction: row;
  }
`
export const Section1RightColumn = styled.div`
  
`