import Link from 'next/link'
import styled from 'styled-components'
import * as S from '.'
export * from '.'

export const Header = styled.header`
  display: contents;
  @media (min-width: ${S.desktop_size}) {
    display: block;
    position: sticky;
    top: 0;
  }
  box-shadow: 0 0 7px rgba(0, 0, 0, 0.1);
`
export const HeaderContainer = styled.div`
  width: 80%;
  max-width: 1080px;
  margin: auto;
`
export const HeaderTop = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  row-gap: 4px;
  column-gap: 13px;
  background-color: #1a2451;
  padding: .75em 2rem;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  a, span {
    display: flex;
    align-items: center;
  }
  span {
    gap: 14px;
  }
  a {
    gap: 4px;
    transition: .4s ease;
    opacity: 1;
    &:hover {
      opacity: .7;
    }
  }
`
interface IHeaderNav {
  'data-ontop': boolean
}
export const HeaderNav = styled.div<IHeaderNav>`
  display: flex;
  align-items: center;
  background-color: #fff;
  transition: .4s ease;
  font-size: 14px;
  padding: 0 10%;
  
  height: 80px;
  &[data-ontop="false"] {
    height: 57px;
  }
  
  position: sticky;
  top: 0;
  justify-content: space-between;
  @media (min-width: ${S.desktop_size}) {
    position: static;
    height: 101px;
    justify-content: center;
  }
`
export const LogoLink = styled(Link)`
  height: 100%;
  flex-shrink: 0;
  margin-right: 10%;
`
export const DesktopLinks = styled.div`
  display: none;
  gap: 22px;
  @media (min-width: ${S.desktop_size}) {
    display: flex;
  }
  a {
    transition: .4s ease;
    color: rgba(0, 0, 0, 0.6);
  }
  a:hover {
    opacity: 0.7;
  }
  a[aria-current="true"] {
    color: #1a2451;
  }
`
export const MobileMenu = styled(S.IconButton)`
  font-size: 45px;
  @media (min-width: ${S.desktop_size}) {
    display: none;
  }
`
export const MobileLink = styled(Link)`
  border-bottom: 1px solid rgba(0, 0, 0, .03);
  color: #666;
  padding: 10px 5%;
  display: block;
  transition: .4s ease;
  &:hover {
    background-color: rgba(0, 0, 0, .03);
    opacity: .7;
  }
`